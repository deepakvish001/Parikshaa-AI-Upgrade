A cricket scorer saves an innings: the runs of every ball and the names of the batters. Once saved, it must **never change**, even though the program keeps reusing and editing the arrays and lists it used.

**Write the class `Innings`** with no way to change it after it is made:

- `Innings(int[] runs, List<String> batters)`
- `int at(int i)`: runs of ball `i` (counted from `0`).
- `int total()`: sum of all runs.
- `int[] runs()`: the runs of all balls.
- `List<String> batters()`: the names, in order. The caller may try to change the returned list; it may refuse with an `UnsupportedOperationException`.
- `Innings with(int i, int r)`: a **new** innings equal to this one, except that ball `i` has `r` runs.

The program around it is written for you. It keeps one array and one list of its own, and a list of saved innings numbered from `1`.
