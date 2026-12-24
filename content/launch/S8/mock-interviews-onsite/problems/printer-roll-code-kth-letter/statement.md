A print shop stores banner text as a short code. A small letter stands for itself. A digit `d` followed by `[body]` means that `body` is printed `d` times in a row. The body is a code too, so groups can sit inside groups.

For example, `a2[b3[c]]` prints `abcccbccc`.

**Find the `k`-th printed letter, counting from 1. If fewer than `k` letters are printed, the answer is `-`.**

Write the function `kthLetter(code, k)` (in Python and C: `kth_letter`) that returns that character.
