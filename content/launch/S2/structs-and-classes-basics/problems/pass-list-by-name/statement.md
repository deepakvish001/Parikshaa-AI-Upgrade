The half-yearly results of Class 10A are out. The school pins a pass list on the notice board: the names of all students who got **at least** the pass mark `p`, in register order, and below them the number of students on the list.

You get `n` students. Each student is one record with two fields: a name and marks.

**Print the name of every student with marks ≥ `p`, one per line, in input order. Then print how many such students there are.**

A student with marks **exactly** equal to `p` passes.

If **no** student passes, print the word `NONE` on one line and `0` on the next line.

Keep each student as a record: `struct Student` in C++, `static class Student` in Java. Then write one function:

- `passIndexes(cls, p)` takes the list of students and the pass mark, and returns the **indexes** of the students who pass, in input order.

The starter code already reads the input, and prints the names for the indexes you return, then the count (or `NONE` and `0` when your list is empty).
