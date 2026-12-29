Write the class `Row` of students who join and leave only at the front or back. Joining returns a **slip**, an `int*` to that student's marks, which must keep pointing at the **real marks of the same student** as long as that student is in the row, however many others join or leave.

- `int* joinFront(int m)`, `int* joinBack(int m)`: seat a new student with marks `m` and return the slip.
- `void leaveFront()`, `void leaveBack()`: remove one student; called only when the row is not empty.
- `int& seat(int i)`: marks of the student at position `i` (0 is the front).
- `int size() const`: number of students.

The program never uses the slip of a student who has left.
