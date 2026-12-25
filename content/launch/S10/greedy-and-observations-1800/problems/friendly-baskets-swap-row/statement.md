`n` baskets stand in a row on a vegetable stall. Each basket holds one kind of vegetable, numbered from `1` to `m`.

Some pairs of **different** kinds are **friendly**. Two baskets that stand next to each other may swap places only if their kinds are a friendly pair. Baskets of other pairs must never pass each other. You may swap as many times as you like.

**Print the smallest row that can be reached.** A row is smaller than another if, at the first place where they differ, it has the smaller kind number.

Write the function `bestLine(m, row, pairs)` (in Python and C: `best_line`).
