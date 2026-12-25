A school makes a merit list. For each student it knows the roll number, the marks and the number of days absent. Higher marks come first. With equal marks, **fewer days absent** come first. If both are equal, the smaller roll number comes first.

**Write `void make_merit_list(Student a[], int n)`** which puts the array itself in merit order. The type is already written:

`typedef struct { int roll; int marks; int absent; } Student;`

The program fills the array, calls your function and prints each student in the new order. Each student must keep their own roll number, marks and absent days.
