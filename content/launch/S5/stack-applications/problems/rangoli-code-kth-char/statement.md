In a code, a lowercase letter is one dot and `k[...]` repeats the pattern inside `k` times; blocks can nest. `2[ab]c` decodes to `ababc`, and `3[x2[yz]]` to `xyzyzxyzyzxyzyz`. Patterns can be gigantic: `999[999[999[a]]]` has almost `10^9` dots.

**For each code `s` and position `p`, print the `p`-th character of the decoded pattern** (from 1), or `-` if it is shorter.

- Letters, digits, `[` and `]` only, no spaces.
- `k` is 1 to 999, no leading zero, possibly several digits (`12`, `100`), and always right before `[`.
- Every `[` is closed, and a block is never empty.

Write a function `kthChar(s, p)` (in Python and C: `kth_char`). Do not build the pattern: it can be longer than `10^18`. Nesting is tens of thousands deep, so use a stack, not recursion. Store any length of `2 · 10^18` or more as `2 · 10^18`: every `p` is at most `10^18`.
