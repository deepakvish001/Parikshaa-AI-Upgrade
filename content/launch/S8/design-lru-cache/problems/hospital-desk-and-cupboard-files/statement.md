Sister Kavya handles patient files. Her desk holds at most `d` files and the cupboard behind her at most `c` files. All other files are in the record room.

`openFile(patient)` does this:

- It first answers where the file is now: `1` on the desk, `2` in the cupboard, `0` in the record room.
- The file is then put on the desk as the **most recently opened** one.
- If the desk now has more than `d` files, the desk file opened longest ago moves to the cupboard.
- If the cupboard now has more than `c` files, the file that **went into the cupboard longest ago** goes back to the record room.

A file that comes from the cupboard leaves the cupboard first, so it frees its place before another file moves in.

**Write the class `FileDesk`** with the constructor `FileDesk(d, c)` and the method `openFile(patient)`, in O(1) average time. In Python and C the method is `open_file` (C: `desk_new`, `desk_open_file`).
