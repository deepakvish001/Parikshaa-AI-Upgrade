`n` employees have ids `1` to `n`. `boss[i]` is the id of `i`'s boss, or `0` if `i` is a **top boss**. There can be several top bosses, and a boss can have a bigger id. Following bosses from anyone always reaches a top boss.

The **level** is `1` for a top boss, and `1` + the boss's level for everyone else. **Print the level of every employee, and on a second line the largest level.**

Write a function `levelOf(i)` (in Python and C: `level_of`): the level of `i` is the level of `boss[i]` plus 1. Watch two things:

- One chain can hold all `100000` employees. Climbing the whole chain again for each is about `5 · 10^9` steps: store `level[i]` the first time and reuse it.
- That chain makes a recursion `100000` calls deep. That fits in C++ with an 8 MB stack. In Java use a thread with a big stack; in Python, C and JavaScript use a loop and your own stack.
