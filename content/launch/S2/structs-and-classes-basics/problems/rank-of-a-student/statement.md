It is result day at Green Valley School. The register of class 10A lists every student as a **roll number**, a **name** and the **marks** out of 100. All morning, parents come to the office window and ask for one roll number at a time: "What is my child's rank?"

You get `n` students, then `q` queries. Each student is one record with three fields: a roll number, a name and marks.

**For each query, print the student's name and rank, or `NOT FOUND` if no student has that roll number.**

- The **rank** of a student is `1` + the number of students with **strictly more** marks.
- Students with **equal** marks share the same rank. For marks `90, 75, 75, 60` the ranks are `1, 2, 2, 4`.
- The register is **not** sorted by marks or by roll number.
- A query may ask a roll number that is not in the register: print `NOT FOUND`. The same roll number may be asked more than once.

Keep each student as a record: `struct Student` in C++, `static class Student` in Java. Then write two functions:

- `findRoll(cls, roll)` returns the **index** of the student with that roll number, or `-1` if there is none.
- `rankOf(cls, idx)` returns the rank of the student at index `idx`.

The starter code already reads the input, calls both functions for each query, and prints the answers. With `n` and `q` up to 2000, scanning the whole list for each query is fast enough.
