The hostel mess of IIT Kharagpur has a token machine. It keeps the tokens of the day in a **dynamic array** that starts **empty with capacity `c`**. Each token is one **push**:

- if the array is not full, the push writes the token: **real cost 1**;
- if the array is **full** (size = capacity), the push first copies every token into a new array that is **`f` times** as big, then writes the token: **real cost 1 + size**.

The mess secretary, Sneha, wants to charge a **fixed fee of `P` coins** for every push and drop it into a piggy bank. `P` does not have to be a whole number: the bank also takes paise, so any fraction of a coin is fine. After each push, the real cost of that push is paid **from the bank**. The bank starts with 0 coins and must **never go below 0**, after any push.

For example, with `c = 1`, `f = 2`: the real costs of pushes 1, 2, 3, 4, 5 are `1, 2, 3, 1, 5` (pushes 2, 3 and 5 grow the array, copying 1, 2 and 4 tokens). With `P = 2`, after 3 pushes the bank has `6 - 6 = 0`, but after 5 pushes it has `10 - 12 = -2`. With `P = 3` it never goes below 0.

There are `t` days. **For each day, print the smallest fee `P` that keeps the bank at 0 or more after every one of the `n` pushes, as a fraction `p/q` in lowest terms** (no common factor, `q ≥ 1`). For the example above the smallest fee is `12/5`: after 5 pushes the bank has exactly 0. Every push costs at least 1, so the answer is at least `1/1`.

Write a function `fairFee(n, c, f)` (in Python and C: `fair_fee`) that returns the two numbers `p` and `q`.

The numbers are huge: `n` and `c` can be `10^18`, so you cannot do the pushes one by one. Do not use floating point: the fraction must be exact. In C++ and Java, `capacity · f` can overflow a 64-bit integer, so check before you multiply.
