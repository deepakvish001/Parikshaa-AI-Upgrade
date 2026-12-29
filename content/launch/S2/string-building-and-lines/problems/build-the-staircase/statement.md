You get `n`. **Print a right-aligned staircase of `n` rows.** The top row has 1 box, the next row has 2, and the bottom row has `n`. A box is the character `#`, and an empty place is a space. Row `i` (from 1 at the top to `n` at the bottom) has `n - i` **spaces** on the left and then `i` characters `#`, so every row ends at the same right edge. Do not print spaces after the last `#` of a row.

Write the function `staircase(n)`. It returns the whole picture as one string, with every row ending in a new line. The program around it reads `n` and prints what your function returns, once.

For `n = 900` the picture has about 810000 characters. Build it in one string: in C++ add to it with `+=`, in Java use a `StringBuilder`, because Java `+=` on a String copies the whole string each time.
