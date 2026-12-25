The stalls of a mela are numbered `0, 1, 2, ...`. Every evening the committee gives a diya to stall `l`, then jumps ahead by exactly `2^s` stalls and gives another one, and so on, **as long as the stall number is not above `r`**. So the chosen stalls are `l, l + 2^s, l + 2·2^s, ...`.

The **lucky code** of the evening is the bitwise XOR of the numbers of all chosen stalls.

**You are given `q` evenings. Find the lucky code of each one.**

Write the function `luckyCode(q, l, r, s)` (in Python and C: `lucky_code`) that returns the `q` codes in the order of the evenings.
