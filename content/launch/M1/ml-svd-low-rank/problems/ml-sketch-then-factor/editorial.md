## Problem

**Find the best table of at most k layers inside the space that the mixes can reach, and what it loses.**

```text
Input       Output
2           3.671512 0.460800
2 2 1 0 1   3.865538 0.402305
3 0
0 4
1
1
2 2 1 1 1
3 0
0 4
1
1
```

The one mix has the direction (0.6, 0.8). The best table along it has the strength 3.671512, and 1 - 13.48 / 25 = 0.4608 is lost.

## Understand The Problem

- Only the space of the mixes counts, not the mixes themselves.
- `l` mixes are used, and `k` layers are kept at the end.
- The answer is worse than the best possible one, and it gets closer with every pass.

> **Note:** The extra mixes are cheap insurance. A strong layer that one random mix hardly sees is caught by another.

## Coming Up With The Solution

### Example 1: strengths 100 and 1

A mix holds the two layers in the shares 1 and 1. After the first product they are 100 and 1. After one pass they are 1000000 and 1, after 4 passes 10^18 and 1. A number of the computer has 16 digits, so the second layer is gone from every column. Squared up after each product, the second column still points to it.

**Why this example?** It shows that the fault is in the digits and not in the formula.

### Brute force

Compute Y with hundreds of digits. This is right, but every step is a thousand times slower.

### Optimal

Right columns Q for the same space may be put in after each product, since a product of the space depends on the space only. At the end Q Q^T A is the closest reachable table without a limit. Q does not change strengths, so split Q^T A, which has l rows. Its first k strengths are those of T. What is lost is the whole sum of squares minus theirs.

## Writing The Solution

Read the input, call `sketch_layers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p · m · n · l) and the extra space is O(m · n).

Common mistake: Keeping k mixes from the start. The l - k extra ones are what makes the first k good.

**Look at a big table through a small, clean window, and clean it after every look.**
