The fest banner is a long strip of cloth made of equal squares in one row.

The decoration team folds it in half `k` times. Each fold brings one half exactly over the other. After all folds, the folded pile is `w` squares long, numbered `1` to `w` from the left.

Then they punch holes through the whole pile at `m` different squares `p[1], ..., p[m]`. Each punch goes through every layer. After that the banner is opened flat again.

The opened banner has `w * 2^k` squares, numbered from the left starting at `1`. The leftmost `w` of them are in the same order as the squares of the pile.

**For each of `q` numbers `j`, find the square of the `j`-th hole counted from the left of the opened banner.**

Write the function `holePositions`. It gets `w`, `k`, the array `p` and the array `j` and returns one square number for each `j`.
