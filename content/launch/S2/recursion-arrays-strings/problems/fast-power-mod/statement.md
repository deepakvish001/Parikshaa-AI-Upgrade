Nikhil is building a small lock for his hostel cupboard. To check a code, the lock needs **`b` to the power `e`, modulo `m`**: the remainder when `b^e` is divided by `m`. The numbers are huge: `b` and `e` can each be as large as `10^18`, so `b^e` itself has more digits than any computer can store.

You get `t` lines `b e m`. For each line, **print `b^e mod m`**.

Write it with one recursive function, **fast power**:

- `fastPow(b, e, m)` returns `b^e % m`, for a base `b` that is already reduced, `0 ≤ b < m`.
- The base case is `e == 0`: `b^0 = 1`, so return `1 % m`. (When `m = 1`, every remainder is 0, also this one.)
- In the recursive case, compute `half = fastPow(b, e / 2, m)` **once** (integer division). Then the answer is `half · half % m`, and if `e` is odd, multiply by `b` once more and take `% m` again.
- **Before the first call**, reduce `b` with `b % m`. Then every product is of two numbers below `m ≤ 10^9`, so it stays below `10^18` and fits in 64 bits.

Each call halves `e`, so the recursion is at most 61 calls deep. Calling `fastPow(b, e / 2, m)` twice instead of once gives the same answer, but it makes more than `2e` calls: far too slow.
