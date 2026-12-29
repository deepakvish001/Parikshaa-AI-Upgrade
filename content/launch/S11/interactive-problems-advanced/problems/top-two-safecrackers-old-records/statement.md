Find the **best** and **second-best** safecracker. All have different skill, and the more skilled one always wins a contest.

`n` crackers have **never lost**, numbered `1` to `n`. Old records show cracker `i` has beaten `c[i]` others. Those `c[1] + ... + c[n]` beaten crackers have met nobody else. They are numbered from `n + 1` on: first those beaten by cracker 1, then by cracker 2, and so on.

`ask(x, y)` holds a new contest between two different crackers and returns the winner's number. The judge may choose skills while you ask, as long as no result contradicts an earlier one.

**Return the best and the second best, and make sure the results prove it.** Let `D` be the smallest integer with `2^D ≥ 2^c[1] + ... + 2^c[n]`. You may call `ask` at most `n - 1 + D - 1` times; one more call ends the program with `Too many questions`.

Write the function `topTwo(n, c)` (in Python and C: `top_two`). `c` is indexed from 1. There are at least 2 crackers in all.
