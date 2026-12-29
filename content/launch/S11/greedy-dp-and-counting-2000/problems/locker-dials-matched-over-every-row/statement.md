`n` lockers stand in a row, and dial `i` shows `a[i]`. One **turn** changes one dial by `1`, up or down.

For a **block** of neighbouring lockers `l..r`, all its dials must show the same number, which you choose so as to use as few turns as possible. That is the **cost** of the block. Every block starts again from `a`.

**Add up the cost of all `n·(n+1)/2` blocks.** Print the sum modulo `1000000007`.

Write the function `totalTurns(a)` (in Python and C: `total_turns`).
