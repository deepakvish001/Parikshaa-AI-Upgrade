Keep a changing set of book numbers and answer for the k-th smallest. Every book has a number from `1` to `100000`. At the start the set is empty. Then `q` lines of work arrive:

- `+ x`: book `x` is added. If it is already there, nothing changes.
- `- x`: book `x` is removed. If it is not there, nothing changes.
- `? k`: asks for the **k-th smallest book number present now**. `k = 1` means the smallest.

**Answer every question. If there are fewer than k books, the answer is -1.**

Write the function `runRegister(q, kind, num)` (in Python and C: `run_register`) that returns the answers to the `?` lines in order.
