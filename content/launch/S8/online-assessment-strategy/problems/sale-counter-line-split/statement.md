**Find the smallest possible time at which every customer is billed.** If even `k` counters cannot take all `n` customers, print `-1`.

- `n` customers stand in one line. Customer `i` needs `t_i` seconds to be billed.
- At most `k` counters can be opened.
- Each counter gets a **block of neighbours** from the line, so the order does not change.
- One counter may take **at most `m` customers**.
- All counters start together, and a counter's time is the sum of its customers' seconds.

Write the function `finishTime(t, k, m)` (in Python and C: `finish_time`).
