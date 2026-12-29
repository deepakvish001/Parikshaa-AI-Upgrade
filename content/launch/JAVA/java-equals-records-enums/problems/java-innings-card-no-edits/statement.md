Write the class `Innings`, a saved cricket innings that **never changes** after it is made, even though the program keeps reusing and editing its arrays and lists.

- `Innings(int[] runs, List<String> batters)`
- `int at(int i)`: runs of ball `i` (from `0`).
- `int total()`: sum of all runs.
- `int[] runs()`: runs of all balls.
- `List<String> batters()`: names in order. The caller may try to change the returned list; it may refuse with `UnsupportedOperationException`.
- `Innings with(int i, int r)`: a **new** innings equal to this one, except that ball `i` has `r` runs.

The program is written. It keeps one array and one list of its own, and saved innings numbered from `1`.
