A hostel keeps the names of the students of one wing in an array `beds` (bed `1` is `beds[0]`). Three people want a list made from it.

**Write three methods.**

- `static List<String> board(String[] beds)`: the warden's board. It is the **same data** as the array: a change in the array shows on the board, and `set` on the board changes the array. Nobody can add a name to it.
- `static List<String> notice(String[] beds)`: the printed notice. It holds the names **as they are now** and can never change: `set` and `add` throw `UnsupportedOperationException`.
- `static List<String> draft(String[] beds)`: the student's own rough list. It starts with the same names and allows `set` and `add`. It never changes the array, and later changes of the array do not show in it.

The program calls each method once, at the start, and then plays `q` operations.
