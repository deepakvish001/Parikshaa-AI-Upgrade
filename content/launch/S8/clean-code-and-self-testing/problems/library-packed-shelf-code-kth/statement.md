A library writes the order of books on a long shelf as a short code. Each capital letter is one book of that series. A number followed by a bracket, such as `3(AB)`, means the part inside the bracket is placed that many times: `ABABAB`. Brackets can be nested, and parts written side by side are placed one after another. So `A2(B3(C))D` means `ABCCCBCCCD`.

The full shelf can be far too long to write out.

**Find the letter of the k-th book, counting from 1. If the shelf has fewer than `k` books, the answer is `-`.**

Write the function `kthBook(code, k)` (in Python and C: `kth_book`) that returns this character.
