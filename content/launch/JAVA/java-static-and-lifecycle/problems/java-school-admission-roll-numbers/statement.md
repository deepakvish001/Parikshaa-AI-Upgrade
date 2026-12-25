A school office admits students one by one. The first student admitted gets roll number `1`, the next one `2`, and so on. The office also wants to know how many students have joined so far.

**Write the class `Student`** with:

- a constructor `Student(String name)` that gives the new student the next roll number;
- `int roll()` and `String name()` for this student;
- a `static int total()` that returns how many `Student` objects have been made. It must work even when there is no student yet, in which case it returns `0`.

The program around the class is written for you. It runs `q` commands:

- `join NAME` makes a student and prints the roll number;
- `total` prints `Student.total()`;
- `show K` prints the name and roll number of the `K`-th student who joined, or `none` if fewer than `K` have joined.
