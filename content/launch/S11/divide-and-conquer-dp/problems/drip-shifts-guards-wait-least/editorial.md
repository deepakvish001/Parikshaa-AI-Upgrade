## Problem

**Split the fields into k shifts so that the sum of (fields × minutes) is smallest.**

```text
Input       Output
5 2         20
1 1 2 2 2
```

With two shifts, the block 1 1 2 costs 3 × 4 and the block 2 2 costs 2 × 4, which is 20 together.

## Understand The Problem

- A shift's cost is its number of fields times its total minutes.
- Fields can be grouped in any way, the input order means nothing.
- Exactly `k` shifts are used, none empty.

> **Note:** More shifts never hurt, since splitting a shift lowers both factors.

## Coming Up With The Solution

### Example 1: a different list

Take minutes 1 1 1 9 with 2 shifts. Putting 9 alone costs 3 × 3 + 9 = 18. The split two and two costs 4 + 20 = 24. So the long field wants a small shift.

**Why this example?** It shows that shift sizes are far from equal when the minutes differ a lot.

### Brute force

Sort, then for every prefix try every last cut. That is O(k n²), about two billion steps here.

### Optimal

If a crowded shift held a longer field than a smaller shift, swapping the two fields would not raise the cost. So after sorting every shift is a block. The cost of a block, size × sum, satisfies the quadrangle inequality, so the best last cut never moves left. Solve the middle prefix of a layer, then each half with the cut range it allows.

## Writing The Solution

Read the input, call `leastGuard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:drip-shifts-guards-wait-least-run]]

The time complexity is O(n log n · k) and the extra space is O(n).

Common mistake: grouping only neighbours of the input, without sorting.

**Sort first when groups are free, then look for a monotone cut.**
