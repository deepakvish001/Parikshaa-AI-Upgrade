The festival desk writes its announcements in a small notepad. The text is a list of lines, and both the list and every line can grow. At any moment the whole text can be saved, and any saved state can be brought back later, **as often as wanted**.

```c
typedef struct { char *s; int len; int cap; } Line;
typedef struct { Line *lines; int n; int cap; } Text;
```

**Write these functions.** A text starts as `{NULL, 0, 0}`. Positions count from 0 and are always valid. Every `Line.s` must be a normal string ending in a zero byte.

- `void insertLine(Text *t, int at, const char *word)` puts a new line holding `word` before position `at` (`at` may equal `n`).
- `void appendWord(Text *t, int at, const char *word)` adds the letters of `word` at the end of line `at`.
- `void deleteLine(Text *t, int at)` removes line `at`; later lines move up.
- `Text copyText(const Text *t)` returns a snapshot that shares nothing with `t`.
- `void restoreText(Text *t, const Text *snap)` makes `t` equal to the snapshot. The snapshot must stay unchanged by later edits.
- `void freeText(Text *t)` frees everything.

The program around them is written for you. It reads every word into one buffer and overwrites it after each command.
