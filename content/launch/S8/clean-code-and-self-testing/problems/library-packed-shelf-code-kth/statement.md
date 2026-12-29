Find the `k`-th letter of a string written as a code with nested repeats, without building the whole string.

Each capital letter is one book. A number followed by a bracket, such as `3(AB)`, means the part inside the bracket is placed that many times: `ABABAB`. Brackets can be nested, and parts written side by side follow one another. So `A2(B3(C))D` means `ABCCCBCCCD`.

The full shelf can be far too long to write out.

**Return the letter of the `k`-th book, counting from 1. If the shelf has fewer than `k` books, the answer is `-`.**

Write the function `kthBook(code, k)` (in Python and C: `kth_book`) that returns this character.
