## Problem

**How many items did not sell, and which one sold most?**

```text
Input           Output
2               1 2 0
4 5 2 3 2 3 1   3 0 0
3 0
```

The sales are 2 3 2 3 1. Item 1 has one sale, items 2 and 3 have two, item 4 has none. So one item is unsold and the best is 2.

## Understand The Problem

- Item numbers go from 1 to `n`, so counter `i - 1` belongs to item `i`.
- The third number must be 0 every day.

> **Note:** a day can have no items and no sales.

## Coming Up With The Solution

### Example 1: a small shop

Take five items and sales 5 2 5. `take_zeroed` gives five counters, all 0. The three sales make the counters 0, 1, 0, 0, 2. Walking over them, items 1, 3 and 4 are unsold. Item 2 raises the top to 1, then item 5 raises it to 2. The answer is 3 and 5, and the block is returned.

**Why this example?** it shows why the counters must start at zero.

### Brute force

Count each item by walking over all sales. With `100000` items and `10000` sales that is a billion steps, far too slow.

### Optimal

Ask for `n` zeroed counters with `take_zeroed`, which works like `calloc`. Each sale adds one to its counter. One walk over the counters counts the zeros and keeps the best item, changing it only for a strictly larger count, so the smallest number wins a tie. Then give the block back, on every path through the function. When `n` is 0 the pointer is `NULL`, and both loops do nothing.

## Writing The Solution

Read the input, call `day_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: taking the block with `malloc` and adding to junk, or returning early and keeping the block.

**Counters start at zero, so ask for zeroed memory.**
