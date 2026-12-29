Design two layers of storage where recently opened files stay on a desk and older ones move to a cupboard.

The desk holds at most `d` files and the cupboard at most `c` files. All other files are in the record room.

`openFile(patient)`:

- First answers where the file is now: `1` on the desk, `2` in the cupboard, `0` in the record room.
- Then puts it on the desk as the **most recently opened** one.
- If the desk now has more than `d` files, the desk file opened longest ago moves to the cupboard.
- If the cupboard now has more than `c` files, the file that **went into the cupboard longest ago** goes back to the record room.

A file from the cupboard leaves it first, freeing its place.

**Write the class `FileDesk`** with the constructor `FileDesk(d, c)` and the method `openFile(patient)`, in O(1) average time. Python and C: `open_file` (C: `desk_new`, `desk_open_file`).
