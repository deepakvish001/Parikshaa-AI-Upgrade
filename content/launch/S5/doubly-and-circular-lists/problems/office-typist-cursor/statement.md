Apply typing commands to a text with a cursor, and print the final text.

The text starts empty. The cursor sits between letters, or at the start or end.

- `I c`: type letter `c`; it goes **left** of the cursor.
- `B`: delete the letter just **left** of the cursor; at the start, nothing happens.
- `L`: move the cursor left by one; at the start, nothing.
- `R`: move right by one; at the end, nothing.

**After all `n` commands, print the text**, or `EMPTY` if no letter is left.

Keep a **doubly linked list** of letters and a pointer `cur` to the node just left of the cursor. Write `insertChar(c)`, `backspace()`, `moveLeft()`, `moveRight()` (in Python and C: `insert_char`, `backspace`, `move_left`, `move_right`), with real nodes or an array pool.

> **Note:** Two sentinel nodes, before the first and after the last letter, remove every special case.
