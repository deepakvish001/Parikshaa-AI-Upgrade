Students sit in one long row. A new student joins at the front or at the back, and only the front or the back student ever leaves. Each student has marks.

When a student joins, the teacher takes a **slip**: an `int*` that points at that student's marks. The teacher may change or read the marks through the slip much later. The slip must keep pointing at the **real marks of the same student** for as long as that student is in the row, however many others join or leave.

**Write the class `Row`** with these functions.
- `int* joinFront(int m)` and `int* joinBack(int m)` seat a new student with marks `m` and return the slip.
- `void leaveFront()` and `void leaveBack()` remove one student; they are called only when the row is not empty.
- `int& seat(int i)` gives the marks of the student at position `i` (0 is the front), and `int size() const` the number of students.

The program around the class is written for you. It never uses the slip of a student who has left.
