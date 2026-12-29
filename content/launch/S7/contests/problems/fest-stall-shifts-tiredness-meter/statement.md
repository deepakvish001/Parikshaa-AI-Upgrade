Choose in which of `n` slots to work so that you earn the most.

- Working in slot `i` pays `p[i]` rupees. In every slot you either **work** or **rest**.
- A tiredness meter starts at `0`. Work raises it **by 1**. Rest lowers it **by 2**, never below `0`.
- The meter must **never be more than `k`**.
- Its value at the end of the night does not matter.

**Return the largest total money.**

Write the function `bestEarning(p, k)` (in Python and C: `best_earning`) that returns it.
