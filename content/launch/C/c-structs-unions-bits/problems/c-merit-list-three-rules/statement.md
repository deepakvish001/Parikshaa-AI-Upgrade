**Write `void make_merit_list(Student a[], int n)`**, which puts the array itself in merit order:

- higher marks come first;
- with equal marks, **fewer days absent** come first;
- if both are equal, the smaller roll number comes first.

The type is already written:

`typedef struct { int roll; int marks; int absent; } Student;`

The program fills the array, calls your function and prints each student in the new order. Each student must keep their own roll number, marks and absent days.
