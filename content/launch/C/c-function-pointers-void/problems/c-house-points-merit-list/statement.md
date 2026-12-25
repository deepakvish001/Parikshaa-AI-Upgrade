A school keeps house points for `n` students. Fines can make a total very negative and prizes can make it very large: it may be any value that an `int` holds.

**Write `int byPoints(const void *a, const void *b)`**, a comparator for `qsort` on an array of `struct Student { int roll; int points; };`. The order: more points first; for equal points the smaller roll first.

The program around it reads the students, calls `qsort` with your comparator and prints the list.
