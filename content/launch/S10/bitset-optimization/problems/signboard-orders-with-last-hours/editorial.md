## Problem

**Accept orders to get the most painting hours, each finished by its last hour.**

```text
Input   Output
4       7
3 4
2 5
4 7
1 3
```

Sorted by last hour the orders are (1,3), (3,4), (2,5), (4,7). Taking 3 and 4 hours finishes at 3 and 7, both in time.

## Understand The Problem

- A board is painted in one piece.
- Refused orders cost nothing.
- The goal is hours, not the number of orders.

> **Note:** For a chosen set, painting by earliest last hour is safe whenever any sequence is.

## Coming Up With The Solution

### Example 1: an order that is better refused

Take (3, 3), (4, 9) and (5, 9). Accepting the first gives at most 3 + 5 = 8 hours. Refusing it gives 4 + 5 = 9 hours, finished at hour 9.

**Why this example?** The order that comes first by last hour is not always worth taking.

### Brute force

Try all subsets and check each in sorted sequence. This is 2^n work, and a table over hours needs 5 billion steps.

### Optimal

Sort by last hour. Keep a bitset of totals reachable so far. An order of t hours may extend only totals up to d - t, so cut the bitset there, shift it by t and OR it back. Each order costs about 16000 word operations.

## Writing The Solution

Read the input, call `busiestHours`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signboard-orders-with-last-hou-run]]

The time complexity is O(n log n + n · D / 64), D is the largest d and the extra space is O(D / 64).

Common mistake: the greedy that throws away the longest order when time overflows. It counts orders well but loses hours.

**A deadline is a mask applied before the shift.**
