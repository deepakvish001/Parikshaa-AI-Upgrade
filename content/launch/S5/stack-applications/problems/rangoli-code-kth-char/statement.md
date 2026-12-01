For the Diwali rangoli competition at Kendriya Vidyalaya, Meera writes each border pattern as a short code. A lowercase letter is one coloured dot. A block `k[...]` means "the pattern inside the brackets, `k` times in a row". Blocks can be nested.

For example, `2[ab]c` decodes to `ababc`, and `3[x2[yz]]` decodes to `xyzyzxyzyzxyzyz`.

The codes are short, but the decoded patterns can be gigantic: `999[999[999[a]]]` already has almost `10^9` dots. The judges want to check single dots. For each code `s` and position `p`, **print the `p`-th character of the decoded pattern** (counting from 1), or `-` if the decoded pattern has fewer than `p` characters.

The rules of a code:

- It has lowercase letters, digits and the brackets `[` and `]`, and no spaces.
- A number `k` (from 1 to 999, no leading zero, possibly more than one digit, like `12` or `100`) always comes right before a `[`.
- Every `[` is closed by a `]`, and a block is never empty.

Write a function `kthChar(s, p)` (in Python and C: `kth_char`) that returns the character. Do not build the decoded pattern: it can be longer than `10^18`. Blocks can be nested tens of thousands of levels deep, so use a stack, not recursion. When you compute lengths, store any length of `2 · 10^18` or more as just `2 · 10^18`: every `p` is at most `10^18`, so that is enough.
