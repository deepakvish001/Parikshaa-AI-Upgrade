Neha runs the coding club at her school in Indore. To practise, the juniors type only the bracket skeleton of a program, using four kinds of brackets: round `()`, square `[]`, curly `{}` and angle `<>`.

A string of brackets is **balanced** when every opener is closed later by a closer of the same kind, and two pairs never cross. So `<[]>()` is balanced, but `([)]` is not: the `(` opened inside the `[` must close first. The empty string is balanced too.

Neha's checker reads a skeleton from the start and wants to know how much of its beginning is good. A **prefix** is the first few characters of the string, or the whole string.

**For each string, print the length of its longest prefix that is balanced.** If no prefix except the empty one is balanced, print `0`.

Write a function `longestBalancedPrefix(s)` (in Python and C: `longest_balanced_prefix`) that returns this length for one string.

For example, in `([]){<}>` the prefix `([])` of length 4 is balanced. The longer prefixes are not: in `{<}` the last bracket closes the wrong kind, and no prefix that contains that mistake can be balanced.
