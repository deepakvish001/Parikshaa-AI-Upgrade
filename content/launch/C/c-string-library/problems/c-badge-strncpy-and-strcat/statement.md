Every crew member on a film set gets a badge printed from a small buffer. The text is the name, then `-`, then the department. The badge holds at most `w` characters, so **only the first `w` characters of that text are kept**.

**Write `void make_badge(char *badge, int w, const char *name, const char *dept)`.** `badge` has room for exactly `w + 1` bytes. Leave in it the kept characters as a proper C string.

The program around it prints the badge inside `[` and `]`. It prints `BROKEN` instead if the string has no `\0` inside the `w + 1` bytes, or if any byte after them was changed.
