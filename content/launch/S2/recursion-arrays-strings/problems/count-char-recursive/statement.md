You get `t` lines, each with a word and a letter `c`. **How many times does the letter `c` appear in the word?** Count only the exact letter: when `c` is `a`, a capital `A` does not count, because a **capital** letter like `A` is different from a **small** one like `a`.

Write it with one recursive function and no loop:

- `countFrom(s, i, c)` returns how many times `c` appears in `s[i], s[i + 1], ..., s[n - 1]`.
- The base case is `i == n`: nothing is left, so the count is 0.
- In the recursive case, add 1 if `s[i] == c` (else 0) to `countFrom(s, i + 1, c)`.
- Pass the word **by reference** with the index (`const string&` in C++), never a shorter substring.

The answer for each line is `countFrom(s, 0, c)`. It can be 0. The recursion goes at most 5001 calls deep.
