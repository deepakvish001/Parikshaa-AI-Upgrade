## Problem

**Keep a bill where the latest line or the costliest line can be removed.**

```text
Input   Output
6       1
A 90    2
A 40    3
A 90    90
S       90
U       40
U
```

The first of the two 90s is struck. The later 90 stays at the end of the bill, so the next undo returns it.

## Understand The Problem

- Lines have an order of adding.
- Two equal prices are different lines.
- The number returned by `add` counts only lines still on the bill.

> **Note:** Removing the first copy or the last copy gives the same number now, but leaves a different line on top, so later answers differ.

## Coming Up With The Solution

### Example 1: two equal prices

Add 25, 80, 25, 80. Strike removes line 1, the first 80, and returns 80. Undo removes line 3, the other 80. Undo then removes the 25 at line 2.

**Why this example?** It shows that which copy was struck decides what undo sees.

### Brute force

Keep a list and, for a strike, search it for the largest price and delete the first copy. With 40000 lines and 20000 strikes that is hundreds of millions of steps.

### Optimal

Number the lines. Push each number on a stack and into a heap ordered by higher price then smaller number. A removal only marks the line gone; before using a top, pop the gone ones.

## Writing The Solution

Make one `BillPad`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:shop-bill-strike-costliest-run]]

The time complexity is O(log q) for each operation on average and the extra space is O(q).

Common mistake: forgetting to skip struck lines during undo, or ordering equal prices so the newest comes first.

**Two views of the same items stay in step with one shared gone-mark.**
