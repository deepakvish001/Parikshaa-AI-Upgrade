Kishan's kiln has bricks of `k` grades, numbered `0` to `k − 1`. He has `stock[g]` bricks of grade `g`.

There are `n` buyers. Buyer `i` needs at most `need[i]` bricks and accepts only some grades, given as a number `mask[i]`: grade `g` is accepted if bit `g` of `mask[i]` is 1. A buyer may get bricks of several accepted grades, and may get less than he needs. A brick is sold to at most one buyer.

Kishan asks `q` separate questions. Each question is a pair `g v`: **if the stock of grade `g` were `v` (all other stocks as they are), what is the largest total number of bricks he could sell?** No question changes anything for the next one.

Write the function `whatIf(k, stock, buyers, questions)` (in Python and C: `what_if`) that returns the `q` answers in order.
