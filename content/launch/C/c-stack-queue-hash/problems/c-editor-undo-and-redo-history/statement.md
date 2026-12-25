A nurse types a note on an old ward computer. The note is a row of small letters, empty at the start. The computer can undo, but it remembers **at most `h` changes**.

- `A c` adds the letter `c` at the end. This is a change.
- `D` removes the last letter. This is a change. On an empty note it does nothing and is not a change.
- `U` takes back the newest remembered change. With nothing remembered, it does nothing.
- `R` does again the change that was undone last. With nothing to redo, it does nothing.
- `P` asks for the length of the note and its last letter.

After a new change, nothing can be redone. If a new change would make `h + 1` remembered changes, the **oldest one is forgotten**: it stays in the note but can no longer be undone.

**Write `addLetter`, `removeLetter`, `undo` and `redo`.** Each takes `Editor *e` (and `addLetter` also the letter `c`). The struct is given, with `note` and `len` which the program prints; you may add fields.
