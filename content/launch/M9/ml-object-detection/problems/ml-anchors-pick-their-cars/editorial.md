## Problem

**Give each anchor a car, background or "left out", and make sure each car that touches an anchor has asked for its best one.**

```text
Input         Output
1             0 -2 1 -1
4 2 0.3 0.7   1 1
0.8 0.1
0.5 0.2
0.1 0.4
0 0.2
```

Car 1 never reaches 0.7. Its best value is 0.4 at anchor 2, so step 2 gives it that anchor, which step 1 had left out.

## Understand The Problem

- Step 1 reads along rows, step 2 down columns.
- A value equal to `high` counts as a match, and a value equal to `low` is not background.
- Step 2 may take an anchor away from the car that step 1 gave it.

> **Note:** The unsure anchors are left out on purpose. Half a car in the box is a bad example of a car and a bad example of nothing.

## Coming Up With The Solution

### Example 1: two cars parked close together

The lines are 0.3 and 0.7. Anchor 0 overlaps the cars by 0.6 and 0.5, anchor 1 by 0.1 and 0.2. Step 1 gives -2 and -1. Both cars want anchor 0. Car 0 has 0.6 and wins, so the result is 0 and -1, with counts 1 and 0.

**Why this example?** It shows that a car can still end with no anchor at all.

### Brute force

For every anchor collect the cars that want it and choose among them. This is clear, but loops over the whole table in Python are slow on real photos.

### Optimal

The largest value of each row gives step 1 for all anchors at once. For step 2 find each car's best anchor and value, drop the zeros, and sort the cars by rising value, with the larger index first among equals. Write them in this order: a later write replaces an earlier one, so the rightful car stays.

## Writing The Solution

Read the input, call `match_anchors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(A * G + G log G) and the extra space is O(A + G).

Common mistake: Forgetting that `argmax` of a column of zeros is 0. A car that touches nothing would then steal anchor 0.

**When writes can clash, sort them so that the right one comes last.**
