## Problem

**How do you shift and copy blocks of an `int` array without losing values or leaving the array?**

```text
Input       Output
5 3         8
4 8 2 9 5   0 0 8 2 0
I 1 2 0
P 3
D 0 1 0
```

Inserting two zeros at position 1 pushes `2 9` partly away and leaves `4 0 0 8 2`. Then the first score is removed and 0 fills the end.

## Understand The Problem

- The length passed to `memmove` is in bytes: cells times `sizeof *score`.
- `k` is cut to `n - p` before any arithmetic with it.

> **Note:** the board has a fixed size, so something always falls off or gets filled.

## Coming Up With The Solution

### Example 1: an insert near the end

Board `5 6 7 8`, insert 3 cells of value 2 at position 2. Only two places exist from position 2, so `k` becomes 2. The cells that survive number `4 - 2 - 2 = 0`, and `memmove` moves nothing. The loop writes 2 twice, and the board is `5 6 2 2`.

**Why this example?** without the cut, the moved length would be negative.

### Brute force

Shift by one place, `k` times. Each shift walks the whole tail, so one insert can cost a hundred thousand shifts of a hundred thousand cells.

### Optimal

Work out how many cells survive, `n - p - k`, and move them once with `memmove`, which is correct even when the old and new places overlap (`memcpy` is not). Then fill the freed places with a loop. `memset` would repeat one byte: with `v = 1` each cell would become 16843009.

## Writing The Solution

Read the input, call `insert_cells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per operation and the extra space is O(1).

Common mistake: forgetting `sizeof`, or using `memset` for a value that is not 0.

**`memmove` for overlap, a loop for values, and count in bytes.**
