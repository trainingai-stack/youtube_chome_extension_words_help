import React from 'react';
import { WordStatus } from '../types';

interface SubtitleWordProps {
  word: WordStatus;
  onWordClick: (word: string) => void;
  onWordRightClick: (word: string, event: React.MouseEvent) => void;
}

const SubtitleWord: React.FC<SubtitleWordProps> = ({ word, onWordClick, onWordRightClick }) => {
  const getWordClassName = () => {
    const classes = ['subtitle-word'];
    if (word.isKnown) {
      classes.push('known');
    } else if (word.isPriority) {
      classes.push('priority');
    } else {
      classes.push('unknown');
    }
    return classes.join(' ');
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onWordClick(word.word);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onWordRightClick(word.word, e);
  };

  return (
    <span
      className={getWordClassName()}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      title={word.isKnown ? '已知单词' : (word.isPriority ? '高频词 - 点击学习' : '未知单词')}
      style={{
        cursor: 'pointer',
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '20px',
        fontWeight: 500,
        display: 'inline-block',
        whiteSpace: 'pre',
      }}
    >
      {word.word}
    </span>
  );
};

interface SubtitleLineProps {
  words: WordStatus[];
  onWordClick: (word: string) => void;
  onWordRightClick: (word: string, event: React.MouseEvent) => void;
}

const SubtitleLine: React.FC<SubtitleLineProps> = ({ words, onWordClick, onWordRightClick }) => {
  return (
    <div 
      className="subtitle-line"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '4px',
        marginBottom: '8px',
        lineHeight: '1.6',
        flexDirection: 'row',
      }}
    >
      {words.map((word, index) => (
        <SubtitleWord
          key={`${word.word}-${index}`}
          word={word}
          onWordClick={onWordClick}
          onWordRightClick={onWordRightClick}
        />
      ))}
    </div>
  );
};

interface SubtitleDisplayProps {
  subtitles: WordStatus[][];
  onWordClick: (word: string) => void;
  onWordRightClick: (word: string, event: React.MouseEvent) => void;
  onMouseDown: (e: React.MouseEvent) => void;
  position: { left: string; top: string } | null;
  isDragging: boolean;
}

const SubtitleDisplay: React.FC<SubtitleDisplayProps> = ({
  subtitles,
  onWordClick,
  onWordRightClick,
  onMouseDown,
  position,
  isDragging
}) => {
  if (!subtitles || subtitles.length === 0 || !position) {
    return null;
  }

  return (
    <div
      className={`subtitle-container ${isDragging ? 'dragging' : ''}`}
      onMouseDown={onMouseDown}
      style={{
        position: 'absolute',
        left: position.left,
        top: position.top,
        transform: 'translate(-50%, 0)',
        zIndex: 9999,
        background: 'rgba(0, 0, 0, 0.85)',
        padding: '16px 24px',
        borderRadius: '8px',
        cursor: 'move',
        pointerEvents: 'auto',
        userSelect: 'none',
        backdropFilter: 'blur(4px)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
        display: 'block',
        boxSizing: 'border-box',
      }}
    >
      {subtitles.map((lineWords, lineIndex) => (
        <SubtitleLine
          key={lineIndex}
          words={lineWords}
          onWordClick={onWordClick}
          onWordRightClick={onWordRightClick}
        />
      ))}
    </div>
  );
};

export default SubtitleDisplay;
