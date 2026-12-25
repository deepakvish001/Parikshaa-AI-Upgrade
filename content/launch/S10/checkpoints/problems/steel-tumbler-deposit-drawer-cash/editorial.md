## Problem

**Find the smallest starting cash when at most one person may go to the front.**

```text
Input        Output
4            4
-3 -4 5 -2
```

In the given order the totals are -3, -7, -2, -4, so 7 is needed. With the third person first they become 5, 2, -2, -4, and 4 is enough. The whole line adds up to -4, so no order can need less.

## Understand The Problem

- The starting cash must cover the lowest point of the running total.
- Moving one person changes only the totals before their old place.
- The answer can be 0, and it can be far larger than 32 bits.

> **Note:** The total of the whole line never changes, whatever the order.

## Coming Up With The Solution

### Example 1: a payer who stands late

Take -6, -1, 8. The totals are -6, -7, 1, so 7 is needed. Call the 8 first: the totals are 8, 2, 1, and nothing is needed.

**Why this example?** One late payer is exactly the case where moving helps the most.

### Brute force

Try every person at the front and walk the line each time. With 100000 people this is about 10 billion steps.

### Optimal

Let `total` be the running totals. When person `j` goes first, each total before `j` becomes `x[j]` plus its old value, including the empty start. Totals from `j` on are unchanged. So the lowest point is the smaller of `x[j] + before` and `after`, where `before` is a prefix minimum and `after` is a suffix minimum. Also keep the choice of moving nobody. The answer is the best lowest point, turned positive, or 0.

## Writing The Solution

Read the input, call `smallestCash`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:steel-tumbler-deposit-drawer-c-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: calling the person who pays the most, without looking at where they stand.

**When one element moves, find which running totals change and which stay.**
