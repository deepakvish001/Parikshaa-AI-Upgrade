## Problem

**Move at most one lot to the front so that the most lots finish by their cut-off.**

```text
Input      Output
4          4 3
4 1 1 2
10 9 2 9
```

Lot 3 is the only late lot in the given order. Moving it delays lots 1 and 2 by 1 minute, and both still fit.

## Understand The Problem

- The scale never rests, so the finishing minute of a lot is a running sum.
- Moving lot `j` delays only the lots before it.
- The moved lot finishes at minute `d[j]`.

> **Note:** A lot that was late before cannot become on time by being delayed.

## Coming Up With The Solution

### Example 1: one blocked short lot

Take d = 3, 2, 1 and c = 5, 9, 1. Finishing minutes are 3, 5, 6, so the spare times are 2, 4, -5. Move lot 3: it needs 1 minute, both earlier lots have at least 1 spare, and lot 3 is on time. That gives 3 lots.

**Why this example?** It shows that the whole answer can be read from the spare times.

### Brute force

For every lot, build the new line and run it. That is about 2.5 · 10^9 steps for 50000 lots.

### Optimal

Let spare be cut-off minus normal finishing minute. Moving lot `j` leaves all later lots as they were, lowers the spare of each earlier lot by `d[j]`, and puts lot `j` at minute `d[j]`. So the count is: earlier lots with spare at least `d[j]`, plus later lots with spare at least 0, plus one if `d[j]` is within `c[j]`. Scan left to right and keep earlier spare times in a Fenwick tree over values up to 10001.

## Writing The Solution

Read the input, call `jumpQueue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-lot-jumps-the-queue-run]]

The time complexity is O(n log V) and the extra space is O(n + V), V is the largest d.

Common mistake: trying only the late lot with the fewest minutes. A longer lot with a tight cut-off can be worth more.

**Ask which items a change really touches, and count only those.**
