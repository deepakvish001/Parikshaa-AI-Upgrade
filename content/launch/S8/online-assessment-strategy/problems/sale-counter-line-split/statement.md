On sale day, `n` customers stand in one line at a mall. Customer `i` needs `t_i` seconds to be billed. The manager can open at most `k` counters.

Each counter gets a **block of neighbours** from the line, so the order does not change. One counter may take **at most `m` customers**. All counters start together, and a counter's time is the sum of its customers' seconds.

**Find the smallest possible time at which every customer is billed.** If even `k` counters cannot take all `n` customers, print `-1`.

Write the function `finishTime(t, k, m)` (in Python and C: `finish_time`).
