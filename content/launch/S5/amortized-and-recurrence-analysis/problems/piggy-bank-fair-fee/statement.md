Find the smallest fixed fee per push that keeps a bank from going below 0 while a dynamic array grows.

The array starts **empty with capacity `c`**. Each **push**:

- if not full, costs **1**;
- if **full** (size = capacity), first copies every token into an array **`f` times** as big, then writes: cost **1 + size**.

For every push you pay a **fixed fee `P`** into a bank, then the push's real cost is taken out. `P` may be any fraction. The bank starts at 0 and must **never go below 0** after any push.

For example, with `c = 1`, `f = 2`: the costs of pushes 1, 2, 3, 4, 5 are `1, 2, 3, 1, 5` (pushes 2, 3 and 5 copy 1, 2 and 4 tokens). With `P = 2` the bank has `6 - 6 = 0` after 3 pushes but `10 - 12 = -2` after 5. With `P = 3` it never goes below 0.

There are `t` days. **For each day, print the smallest `P` that keeps the bank at 0 or more after every one of the `n` pushes, as a fraction `p/q` in lowest terms** (`q ≥ 1`). For the example the answer is `12/5`: after 5 pushes the bank has exactly 0. The answer is at least `1/1`.

Write a function `fairFee(n, c, f)` (in Python and C: `fair_fee`) that returns the two numbers `p` and `q`.

`n` and `c` can be `10^18`, so you cannot do pushes one by one. Do not use floating point. In C++ and Java, `capacity · f` can overflow 64 bits, so check before multiplying.
