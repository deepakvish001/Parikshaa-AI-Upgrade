You get `t` pairs `m n`. Compute the Ackermann function `A(m, n)` for each, where `m` and `n` are whole numbers. It is defined by three rules:

- `A(0, n) = n + 1`;
- `A(m, 0) = A(m − 1, 1)` when `m ≥ 1`;
- `A(m, n) = A(m − 1, A(m, n − 1))` when `m ≥ 1` and `n ≥ 1`.

You get `t` pairs `m n`. **For each pair, print `A(m, n)`.**

Write it as a recursive function `ackermann(m, n)` that follows the three rules exactly.

In every test `m ≤ 3` and `A(m, n) ≤ 1000`, so the call stack is at most about 1000 frames deep. All the answers of one test add up to at most 1500.
