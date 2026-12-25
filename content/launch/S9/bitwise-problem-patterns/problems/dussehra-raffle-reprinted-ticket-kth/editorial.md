## Problem

**Find the `k`-th smallest value of `v ^ c` for `v` from `L` to `R`.**

```text
Input     Output
1         2
3 9 6 3
```

In sample 1 the printed numbers are 5, 2, 3, 0, 1, 14 and 15, so the third smallest is 2.

## Understand The Problem

- XOR with `c` never makes two tickets equal.
- The range can hold `10^18` tickets.
- The numbers need 64 bits.

> **Note:** XOR does not keep the order, so the `k`-th original ticket is not the answer.

## Coming Up With The Solution

### Example 1: a block of eight

Take the numbers 8 to 15 and `c = 6`. Their upper part is `1`, and it stays XORed with the upper part of 6, which is 0. The lower three bits take every value from 0 to 7, and XOR with 6 only shuffles them. So the printed set is again 8 to 15.

**Why this example?** It shows that a whole block stays a block.

### Brute force

Build all printed numbers and sort them. With `10^18` tickets this cannot run.

### Optimal

Call a block aligned if it has `2^j` numbers and starts at a multiple of `2^j`. Inside it the low `j` bits take every value once, and the higher bits are fixed. XOR with `c` shuffles the low bits and changes the fixed bits the same way for all, so the result is the aligned block starting at `(start ^ c)` with its low `j` bits cleared. Any range `[L, R]` splits into at most about 120 aligned blocks: from `L`, take the largest block that starts there and fits. Sort the new starts, subtract block sizes from `k`, and answer `start + k - 1` in the block where `k` fits.

## Writing The Solution

Read the input, call `kthTickets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dussehra-raffle-reprinted-tick-run]]

The time complexity is O(q · 60 log 60) and the extra space is O(60).

Common mistake: forgetting to clear the low bits of the new start.

**XOR sends an aligned block to an aligned block.**
