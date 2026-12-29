Run a stack of bill amounts that can push, pop and report the total of the top `k`.

There are `q` commands:

- `+ x`: a new slip of `x` rupees goes on top.
- `-`: the top slip is pulled off. On an empty spike nothing happens.
- `? k`: the **total of the top `k` slips**; with fewer than `k`, the total of all, and `0` if empty.

**For every `?`, print the answer on its own line.**

For example, after `+ 50`, `+ 20`, `+ 30`, `? 2` sees the slips 50, 20, 30, and gives 20 + 30 = 50. After `-`, `? 5` gives 50 + 20 = 70. After `+ 15`, `? 2` gives 20 and 15: 35.

Write `pushSlip(x)`, `pullSlip()` and `topTotal(k)` (in Python and C: `push_slip`, `pull_slip`, `top_total`). There can be 60000 commands, and a question can ask for every slip, so make every function `O(1)`.

A total can reach `6 · 10^13`: use 64-bit numbers (`long long` in C++ and C, `long` in Java).
