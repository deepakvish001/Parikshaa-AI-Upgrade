## Problem

**Pick lots that stay within `M` for money and within `S` for table space, with the most profit.**

```text
Input    Output
4 5 5    90
4 2 70
2 3 40
3 2 50
1 4 60
```

The pair of lots 2 and 3 uses exactly both limits and earns 90. The richer pair 1 and 4 does not fit on the table.

## Understand The Problem

- Every lot is bought once or not at all.
- Money and area are checked separately.
- Spare money or spare space earns nothing.

> **Note:** Two separate limits mean two separate numbers in the state. The limits are small, at most 100 each.

## Coming Up With The Solution

### Example 1: one lot that is cheap but wide

Limits are 4 money and 4 squares. Lots are (1, 4, 6), (2, 2, 5) and (2, 2, 4). Alone, the first gives 6 and fills the table. The last two together cost 4, cover 4 squares and give 9. So the answer is 9.

**Why this example?** The lot with the largest single profit blocks the table, so a greedy pick fails.

### Brute force

Try every set of lots and check both limits. That is 2^100 sets for 100 lots.

### Optimal

Let `best[money][room]` be the largest profit using at most that money and that many squares. A new lot of cost `c`, area `a` and profit `g` can be skipped, or taken, which gives `best[money - c][room - a] + g`. Walk `money` from `M` down to `c` and `room` from `S` down to `a`, so every value read still belongs to the earlier lots. The work is at most 100 × 100 × 100.

## Writing The Solution

Read the input, call `bestStock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-stall-money-and-table-run]]

The time complexity is O(n · M · S) and the extra space is O(M · S).

Common mistake: adding cost and area together and using one limit `M + S`. Then money can exceed `M` while the sum still fits.

**One dimension of the table for each limit.**
