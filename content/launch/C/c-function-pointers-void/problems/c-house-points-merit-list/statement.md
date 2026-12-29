**Write `int byPoints(const void *a, const void *b)`**, a comparator for `qsort` on an array of `struct Student { int roll; int points; };`.

The order: more points first; for equal points the smaller roll first. There are `n` students, and points may be any value that an `int` holds, very negative or very large.

The program around it reads the students, calls `qsort` with your comparator and prints the list.
