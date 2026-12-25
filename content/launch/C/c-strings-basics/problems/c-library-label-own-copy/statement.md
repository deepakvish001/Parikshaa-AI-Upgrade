A library prints a label for the spine of each book. A label has room for only `width` characters of the book's code.

**Write `int copyLabel(char *dst, const char *src, int width)`.** Copy the first `width` characters of `src` into `dst`, or all of them if `src` is shorter. Then put the end mark `'\0'` right after the last copied character. Return how many characters of `src` did **not** fit (`0` if all fitted).

Write nothing else into `dst`: no byte after the end mark may change. The program around your function fills `dst` with `#` first and counts how many bytes you changed.
