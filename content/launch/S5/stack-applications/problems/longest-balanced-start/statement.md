A string uses four bracket kinds: `()`, `[]`, `{}` and `<>`. It is **balanced** when every opener is closed later by a closer of the same kind and pairs never cross: `<[]>()` is balanced, `([)]` is not. The empty string is balanced. A **prefix** is the first few characters, or the whole string.

**For each of `t` strings, print the length of its longest balanced prefix** (`0` if only the empty one is).

Write a function `longestBalancedPrefix(s)` (in Python and C: `longest_balanced_prefix`) for one string.

For example, in `([]){<}>` the prefix `([])` of length 4 is balanced; the longer ones are not, since `{<}` closes the wrong kind.
