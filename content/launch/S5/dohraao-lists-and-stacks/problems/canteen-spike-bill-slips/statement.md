At the canteen of a polytechnic college in Nashik, Shinde kaka writes every order on a small bill slip and pushes it onto the **spike**: a tall nail on the counter. A new slip always goes on **top**, and a slip can be pulled off only from the top.

Kaka's son Omkar keeps the accounts. Between orders he asks how much money the latest slips hold, so you get `q` commands, one per line:

- `+ x`: a new slip of `x` rupees goes on top of the spike.
- `-`: the top slip is pulled off, because that order was cancelled. If the spike is empty, nothing happens.
- `? k`: Omkar asks for the **total of the top `k` slips**. If fewer than `k` slips are on the spike, the answer is the total of all of them, and `0` for an empty spike.

**For every `?`, print the answer on its own line.**

For example, take the commands `+ 50`, `+ 20`, `+ 30`, `? 2`, `-`, `? 5`, `+ 15`, `? 2`. The first question sees the slips 50, 20, 30 (top last) and adds the top two: 20 + 30 = 50. Then the 30 is pulled off. The second question asks for 5 slips, but only 2 are left, so the answer is 50 + 20 = 70. After the slip of 15 goes on, the top two are 20 and 15: 35.

Write three functions: `pushSlip(x)`, `pullSlip()` and `topTotal(k)` (in Python and C: `push_slip`, `pull_slip`, `top_total`). There can be 60000 commands, and a question can ask for every slip on a tall spike, so adding up `k` slips one by one on each question is too slow: make every function take `O(1)` time.

A total can reach `6 · 10^13`, so use 64-bit numbers (`long long` in C++ and C, `long` in Java).
