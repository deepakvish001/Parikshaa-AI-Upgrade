A police station has `n` lockers in a row. Each locker has a dial, and dial `i` now shows the number `a[i]`. One **turn** changes one dial by `1`, up or down.

For an inspection, a **block** of neighbouring lockers `l..r` is taken, and all its dials must show the same number. The officer chooses that number, and he uses as few turns as possible. This is the **cost** of the block. Every block starts again from the numbers `a`.

**Add up the cost of all `n·(n+1)/2` blocks.** Print the sum modulo `1000000007`.

Write the function `totalTurns(a)` (in Python and C: `total_turns`).
