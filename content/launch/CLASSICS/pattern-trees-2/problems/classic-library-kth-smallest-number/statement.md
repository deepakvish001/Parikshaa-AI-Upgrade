A village library keeps a register of the books that are on its shelf. Every book has a number from `1` to `100000`. At the start the register is empty. Then `q` lines of work arrive, one after another:

- `+ x`: book `x` is put on the shelf. If it is already there, nothing changes.
- `- x`: book `x` is taken away. If it is not there, nothing changes.
- `? k`: the librarian asks for the **k-th smallest book number on the shelf now**. `k = 1` means the smallest.

**Answer every question. If the shelf holds fewer than k books, the answer is -1.**

Write the function `runRegister(q, kind, num)` (in Python and C: `run_register`) that returns the answers to the `?` lines in order.
