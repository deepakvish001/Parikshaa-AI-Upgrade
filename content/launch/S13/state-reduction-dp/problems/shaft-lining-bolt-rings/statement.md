**Find the smallest total cost of sections and joints to line a shaft `n` metres deep.** Sections sit one below another with no gaps. Each has a whole length from `1` to `k`; a section of `L` metres costs `price[L]`, and any number may be bought.

**The length of each section must be a multiple of the length of the section directly above it** (equal is fine). The top one may have any length.

A joint where a section ends at depth `d` and the next begins costs `rock[d]`. There is none at depth `0` or `n`. Sections of 1 metre always work.

Write `leastLining(n, k, price, rock)` (in Python and C: `least_lining`) that returns this cost.
