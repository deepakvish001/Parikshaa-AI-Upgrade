## Problem

**Count the pairs of scouts that have the fire exactly on the segment between them.**

```text
Input   Output
5 0 0   3
2 2
-1 -1
3 3
-4 4
1 -1
```

In the first sample, (-1, -1) is opposite to both (2, 2) and (3, 3), and (-4, 4) is opposite to (1, -1). So there are 3 pairs.

## Understand The Problem

- Only the direction from the fire to a scout matters, never the distance.
- The fire is between two scouts exactly when their directions are opposite.
- Scouts at one spot count separately.

> **Note:** Coordinates reach a billion, so a difference can reach two billion and needs 64 bits.

## Coming Up With The Solution

### Example 1: two on one side, three on the other

Put the fire at (0, 0), two scouts at (0, 1) and (0, 5), and three at (0, -2). Each of the two upper scouts pairs with each of the three lower ones, so there are 6 pairs.

**Why this example?** Scouts on the same side never pair, and the answer is a product of the two group sizes.

### Brute force

Test every pair with a cross product and a dot product. With 35000 scouts this is about 600 million tests.

### Optimal

Move the fire to the origin. Divide the arrow (dx, dy) by the gcd of the two numbers. Now scouts in one direction have the same arrow, and opposite scouts have the negated arrow. Go through the scouts, add the count already stored for the negated arrow, then store the own arrow.

## Writing The Solution

Read the input, call `blockedPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:campfire-between-two-scouts-run]]

The time complexity is O(n log C) and the extra space is O(n).

Common mistake: using a slope or an angle in decimals. Two different directions can round to the same number.

**Compare directions with reduced whole numbers, not with angles.**
