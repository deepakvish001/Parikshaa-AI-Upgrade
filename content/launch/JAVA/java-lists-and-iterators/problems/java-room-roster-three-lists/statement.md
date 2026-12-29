Write three methods that make a list from the array `beds` of student names (bed `1` is `beds[0]`).

- `static List<String> board(String[] beds)`: the **same data** as the array. A change in the array shows on it, and `set` on it changes the array. Nobody can add a name.
- `static List<String> notice(String[] beds)`: the names **as they are now**, never changing: `set` and `add` throw `UnsupportedOperationException`.
- `static List<String> draft(String[] beds)`: starts with the same names and allows `set` and `add`. It never changes the array, and later array changes do not show in it.

The program calls each method once, at the start, and then plays `q` operations.
