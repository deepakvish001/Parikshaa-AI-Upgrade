## Problem

**Choose the item to delete so that the row can be cut into the most separately sortable blocks.**

```text
Input         Output
6             4 3
2 1 9 3 4 5
```

In sample 1 the price 9 sits in front of smaller prices and blocks every cut after it. Without it three cuts are good.

## Understand The Problem

- Exactly one item is sold, even from a sorted row.
- A tray is sorted only inside itself.
- Equal prices may be split between trays.

> **Note:** A cut is good when the largest price on its left is at most the smallest price on its right.

## Coming Up With The Solution

### Example 1: one item that blocks a single cut

Take 1 4 2 5. The cut after item 2 is bad, since 4 is more than 2. On the left only the sale of the 4, the single largest, can help: 1 is left and 1 is at most 2, but then this is the same gap as the cut after item 1. On the right only the sale of the 2 helps.

**Why this example?** It shows why each gap of the new row must be counted once.

### Brute force

Sell each item in turn and count the good cuts of the rest. That is O(n^2), about 6 billion steps at n = 80000.

### Optimal

Look at one cut of the old row and ask which sales make it good. A sale on the left changes only the left maximum. If the cut is already good, every left sale keeps it good. If not, only selling the one largest item helps, when the second largest fits. The right side is the same with the smallest. Selling the item just left of a cut merges it with the cut before, so it is left out on one side, and a cut with nothing after it is no cut. Add a range or a point for each cut to a difference array and take the best position.

## Writing The Solution

Read the input, call `bestSale`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sell-one-item-then-sort-trays-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting that with two equal largest prices, selling one changes nothing.

**When every deletion is asked, ask instead which deletions each cut survives.**
