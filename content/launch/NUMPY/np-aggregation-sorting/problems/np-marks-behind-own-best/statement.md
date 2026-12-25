A teacher has the marks of `s` students in `k` unit tests. Row `i` holds the marks of student `i`. Each student wants to see how far every test was below **their own** best test.

**Write `gap_to_best(marks)`.** `marks` is a 2D integer NumPy array of shape `(s, k)`. Return an array of the same shape where each cell is *(best mark of that row) − (that mark)*.

The program around the function reads the input, calls it and prints the result.
