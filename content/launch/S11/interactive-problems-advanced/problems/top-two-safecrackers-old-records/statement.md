A detective wants the **best** and the **second-best** safecracker of a city. All of them have different skill, and in a contest between two, the more skilled one always wins.

There are `n` crackers who have **never lost**, numbered `1` to `n`. Old records show that cracker `i` has already beaten `c[i]` others. Those `c[1] + ... + c[n]` beaten crackers have never met anyone else. They are numbered from `n + 1` on: first the ones beaten by cracker 1, then those beaten by cracker 2, and so on.

`ask(x, y)` holds a new contest between two different crackers and returns the number of the winner. The judge may choose the skills while you ask, as long as no result ever contradicts an earlier one.

**Return the best and the second best, and make sure the results prove it.** Let `D` be the smallest integer with `2^D ≥ 2^c[1] + ... + 2^c[n]`. You may call `ask` at most `n - 1 + D - 1` times; one more call ends the program with `Too many questions`.

Write the function `topTwo(n, c)` (in Python and C: `top_two`). The array `c` is indexed from 1. There are at least 2 crackers in all.
