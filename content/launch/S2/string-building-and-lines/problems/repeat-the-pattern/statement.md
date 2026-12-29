You get `t` requests, each with a word `w` and a number `k`. **For each one, print `k` copies of `w`, with one `-` between two copies**, like `diya-diya-diya-diya`. There is no dash at the start and no dash at the end. If `k` is 1, the result is just the word.

Write the function `repeatPattern(w, k)`. It returns the border as a string. The program around it reads the requests and prints what your function returns, one border per line.

Some borders are very long (a single line can have up to `800000` characters), so build the string with `+=` in C++ or a `StringBuilder` in Java. Writing `s = s + ...` in a loop copies the whole string each time and is too slow.
