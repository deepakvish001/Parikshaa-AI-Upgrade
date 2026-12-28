## Problem

**Say how likely a played shot was, on the scale of the board, and how that changes with the network's two outputs.**

```text
Input      Output
1          -1.41893853 1.00000000 0.00000000
1 1 -5 2
1
0 -1 0
```

At raw 0 the squashing changes nothing, so only the normal density counts: -0.5 for being one spread away and -0.9189 for the constant.

## Understand The Problem

- Each row is a shot, and the logs of its `d` numbers are added.
- `half` differs from column to column.
- The clip acts before `exp`, and outside its range `rho` changes nothing.

> **Note:** A density may be above 1, so the log may be positive. Near the edge of the board it can be very large.

## Coming Up With The Solution

### Example 1: a shot near the edge

Raw 3, mean 2, spread 1, half range 1. The normal part is -0.5 - 0.919 = -1.419. The slope is 1 - tanh(3)² = 0.00987 with the log -4.619. So log p = -1.419 + 4.619 = 3.200. The derivatives are 1 for the mean and 1 - 1 = 0 for `rho`.

**Why this example?** It shows that the squeezing makes the density at the edge large.

### Brute force

Going number by number in plain Python is right as well, if the slope is written safely; it is only slower.

### Optimal

A stretch du of raw numbers becomes a stretch h · (1 - tanh² u) · du of the board, so the density is divided by that slope and its log is subtracted. With exponentials the slope is 4 / (e^u + e^-u)²; take e^|u| out and the log is 2 · (log 2 - |u| - log(1 + e^(-2|u|))), safe for every u. The slope has no mean and no `rho` in it. So the derivatives are those of the normal: z / sigma and z² - 1, the second one set to 0 where the clip holds.

## Writing The Solution

Read the input, call `shot_odds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d) and the extra space is O(n d).

Common mistake: Adding a tiny number inside log(1 - tanh² u). At u = 20 the true log is -38.6, and a tiny 0.000001 makes it -13.8.

**Change the scale, pay with the log of the slope, and rewrite that log before the computer rounds it away.**
