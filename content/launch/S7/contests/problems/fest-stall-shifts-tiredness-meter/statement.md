You help at a food stall on fest night. The night has `n` slots, one after the other, and working in slot `i` pays `p[i]` rupees. In every slot you either **work** or **rest**.

You have a tiredness meter that starts at `0`:

- if you work, it goes **up by 1**;
- if you rest, it goes **down by 2**, but never below `0`.

The meter must **never be more than `k`**, so you cannot work in a slot if that would push it past `k`. Nothing is asked about the meter at the end of the night.

**Find the largest total money you can earn.**

Write the function `bestEarning(p, k)` (in Python and C: `best_earning`) that returns it.
