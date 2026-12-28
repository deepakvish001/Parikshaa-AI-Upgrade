## Problem

**Find what is wrong in the team's two functions and make both follow the formulas.**

```text
Input                              Output
1                                  5.000000 5.000000 3.465736 0.000000 54.000000 36.000000 54.365637 10.000000
1 10 10 5 5 1
50 40 20 10 60 45 40 10 2 -4 5 0
```

The anchor is 20 wide and 10 high. A move of 5 down is half its height, so `encode` must give 5. The team's program divides by the width and gives 2.5.

## Understand The Problem

- A move is measured in sides of the anchor: x in widths, y in heights.
- The weights only rescale the numbers for training; `decode` takes them out first.
- The limit works on growth alone, on the log size without the weight.

> **Note:** The usual limit is log(1000 / 16), about 4.135. It lets an anchor grow at most 62.5 times.

## Coming Up With The Solution

### Example 1: a flat anchor, 40 by 10

Weights are 10, 10, 5, 5, the limit is 1 and the prediction is 0, 5, 4, 0. The move in y is 0.5 * 10 = 5, not 0.5 * 40 = 20. The log width is 4 / 5 = 0.8, under the limit, so the width is 40 * 2.2255 = 89.02. Cutting 4 to 1 first would give 0.2 and only 48.86.

**Why this example?** Both mistakes show in one row, and neither shows on a square anchor with weights 1.

### Brute force

Write each formula for one row with named numbers. It is slow in Python for many boxes, but it makes a good judge for the array code.

### Optimal

The slice `[:, 2:3]` keeps only the width, and broadcasting quietly uses it for y as well. Both functions need `[:, 2:]`, so that x meets the width and y the height. In `decode` the limit moves inside: divide by the weights first, then take the minimum.

## Writing The Solution

Read the input, call `encode` and `decode`, and print what they return.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Trusting the round trip. Both functions used the width, so the error went in and came out again.

**Test box code on shapes that are not square.**
