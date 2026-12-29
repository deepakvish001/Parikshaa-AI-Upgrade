Find the least total cost to grow `n` empty stalls to their target crate counts.

Stall `i` must end with **exactly `a[i]` crates**. Two moves are allowed, as often and in any order as you like:

- **Trip:** choose one stall and add from `1` to `k` crates to it. It costs `1` rupee.
- **Festival order:** the crates of **every** stall are multiplied by `m` at once. It costs `C` rupees.

Here `k` is smaller than `m`. **Return the least total cost.**

Write the function `cheapestStock(m, k, C, a)` (in Python and C: `cheapest_stock`).
