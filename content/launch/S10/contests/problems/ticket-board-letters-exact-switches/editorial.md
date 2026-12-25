## Problem

**Print the smallest row of `u` letters `U` and `n - u` letters `N` with exactly `k` switches, or `-1`.**

```text
Input   Output
7 2 4   NNNUNUN
```

Four switches mean five blocks. Starting with `N` gives three `N` blocks and two `U` blocks, and the extra `N` letters go in front.

## Understand The Problem

- A block is a longest run of equal letters, and a row with `k` switches has `k + 1` blocks.
- Blocks alternate, so the first letter decides how many blocks each letter gets.
- A letter that has copies needs at least one block, and each block needs at least one copy.

> **Note:** Starting with `N` is always better than starting with `U`, so try it first.

## Coming Up With The Solution

### Example 1: an odd number of switches

Take 8 tickets, 5 urgent, 3 switches. There are 4 blocks, 2 of each letter if we start with `N`. There are 3 `N` letters, so the first `N` block has 2 and the second has 1. The `U` blocks have 1 and 4. The row is `NNUNUUUU`.

**Why this example?** Both letters have spare copies, and they go to different ends.

### Brute force

Try all `2^n` rows in dictionary order and stop at the first good one. It works for 20 tickets, not for 200000.

### Optimal

Count the blocks, then for each start letter count the blocks of `N` and of `U`. The start is possible only if each count is at most the number of copies, and is 0 only when there are no copies. Then fill: the first `N` block takes all spare `N`, so the row begins with as many `N` as it can. The last `U` block takes all spare `U`, so `U` comes as late as possible.

## Writing The Solution

Read the input, call `ticketBoard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ticket-board-letters-exact-swi-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the case `k = 0`, where one letter has no block and must have no copies.

**Count blocks, not switches, and the row builds itself.**
