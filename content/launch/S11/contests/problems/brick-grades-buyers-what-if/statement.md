For each of `q` what-if questions, find the largest total number of bricks that can be sold.

- A kiln has bricks of `k` grades, numbered `0` to `k − 1`, with `stock[g]` bricks of grade `g`.
- There are `n` buyers. Buyer `i` takes at most `need[i]` bricks and only some grades, given by a number `mask[i]`: grade `g` is accepted if bit `g` of `mask[i]` is 1.
- A buyer may get several accepted grades, and may get less than needed. A brick is sold to at most one buyer.

Each question is a pair `g v`: **if the stock of grade `g` were `v` (all other stocks as they are), what is the largest total number of bricks that could be sold?** Questions are separate: none changes anything for the next.

Write the function `whatIf(k, stock, buyers, questions)` (in Python and C: `what_if`) that returns the `q` answers in order.
