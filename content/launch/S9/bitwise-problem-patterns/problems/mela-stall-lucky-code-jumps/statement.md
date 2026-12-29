**For each of `q` queries, find the bitwise XOR of the numbers `l, l + 2^s, l + 2·2^s, ...`, taken as long as the number is not above `r`.**

In words: stalls are numbered `0, 1, 2, ...`. A diya goes to stall `l`, then to every stall exactly `2^s` further on. The **lucky code** is the XOR of the chosen stall numbers.

Write the function `luckyCode(q, l, r, s)` (in Python and C: `lucky_code`) that returns the `q` codes in the order of the queries.
