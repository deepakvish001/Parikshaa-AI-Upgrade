Write the class `Student`: the first student made gets roll number `1`, the next `2`, and so on.

- `Student(String name)`: give the new student the next roll number.
- `int roll()` and `String name()` of this student.
- `static int total()`: how many `Student` objects have been made; `0` when there is none yet.

The program runs `q` commands:
- `join NAME` makes a student and prints the roll number;
- `total` prints `Student.total()`;
- `show K` prints the name and roll number of the `K`-th student who joined, or `none` if fewer than `K`.
