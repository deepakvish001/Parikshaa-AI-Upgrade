**Write the class `MenuBoard`** with `startRead()`, `endRead()`, `startWrite()` and `endWrite()`. Many threads may **read** the board together, but while one **writes**, nobody else may be at it.

- `startRead()` returns as soon as no writer is at the board.
- `startWrite()` returns only when nobody is at the board **and no reader is waiting**. Hungry students go first.
- A reader is not made to wait just because a writer is waiting.
- `startRead()` and `startWrite()` wait without busy looping; the two `end` calls wake those who can now enter.

The program around the class is written for you. It sends people one at a time, lets the board settle, and prints who is inside and who is waiting.
