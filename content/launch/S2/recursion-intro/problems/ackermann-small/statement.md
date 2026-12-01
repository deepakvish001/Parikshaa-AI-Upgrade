In the robotics club, Sir gives the class a strange function `A(m, n)` of two whole numbers. It is defined by three rules:

- `A(0, n) = n + 1`;
- `A(m, 0) = A(m − 1, 1)` when `m ≥ 1`;
- `A(m, n) = A(m − 1, A(m, n − 1))` when `m ≥ 1` and `n ≥ 1`.

The third rule calls `A` **inside** another call of `A`. Rohan says the second number can grow, so the calls may never end. Sir says they always end. Your program will show who is right.

You get `t` pairs `m n`. **For each pair, print `A(m, n)`.**

Write it as a recursive function `ackermann(m, n)` that follows the three rules exactly.

In every test `m ≤ 3` and `A(m, n) ≤ 1000`, so the call stack is at most about 1000 frames deep. All the answers of one test add up to at most 1500.
