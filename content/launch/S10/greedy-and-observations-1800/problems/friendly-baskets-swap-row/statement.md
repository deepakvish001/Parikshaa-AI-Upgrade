Find the smallest row you can reach by swapping neighbouring baskets of friendly kinds.

There are `n` baskets in a row. Each holds one kind of vegetable, numbered `1` to `m`. Some pairs of **different** kinds are **friendly**.

Two baskets next to each other may swap places only if their kinds are a friendly pair. Baskets of other pairs never pass each other. You may swap as many times as you like.

**Print the smallest reachable row.** A row is smaller than another if, at the first place where they differ, it has the smaller kind number.

Write the function `bestLine(m, row, pairs)` (in Python and C: `best_line`).
