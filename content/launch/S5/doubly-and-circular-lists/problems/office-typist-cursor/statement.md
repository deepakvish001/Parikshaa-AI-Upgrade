In the school office, Lata ji types the notices for the board. Her old typing program shows the text and a **cursor**, a thin line that sits between two letters (or at the start or the end). The text starts empty. She uses four commands:

- `I c`: type the letter `c` at the cursor. The letter goes **left** of the cursor, so the cursor ends up right after it.
- `B`: backspace. Delete the letter just **left** of the cursor. If the cursor is at the start, nothing happens.
- `L`: move the cursor one letter left. At the start, nothing happens.
- `R`: move the cursor one letter right. At the end, nothing happens.

**After all `n` commands, print the text.** If no letter is left, print `EMPTY`.

Keep the text as a **doubly linked list** of letters, and keep a pointer `cur` to the node just left of the cursor. Write the four functions `insertChar(c)`, `backspace()`, `moveLeft()` and `moveRight()` (in Python and C: `insert_char`, `backspace`, `move_left`, `move_right`). You may use real nodes, or an array pool where an index plays the role of a pointer.

> **Note:** Two sentinel nodes, one before the first letter and one after the last, remove every special case: the start of the text is just "cur is the first sentinel".
