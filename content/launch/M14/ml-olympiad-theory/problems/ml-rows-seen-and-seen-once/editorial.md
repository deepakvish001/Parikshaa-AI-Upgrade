## Problem

**Average the number of rows drawn at all, and drawn exactly once, over all bags of m draws.**

```text
Input   Output
2       1.500000000e+00 1.000000000e+00
1 2     2.031250000e+00 1.218750000e+00
2
1
2 3
1 2
2 1
```

In case 2 the heavy row is missed by all three draws with chance 0.125 and each light one with 0.421875, so D is 0.875 plus two times 0.578125.

## Understand The Problem

- `c[i]` counts separate rows, so the chance of one row uses the sum of `c * w`.
- Rows with weight 0 add nothing to either number.
- With one possible row the chance is 1, and the logarithm of 1 - p does not exist.

> **Note:** With equal weights and m equal to the number of rows, 63.2 percent are seen. That is the famous out-of-bag third of a random forest; uneven weights leave out more.

## Coming Up With The Solution

### Example 1: three draws, two rows

Weights 3 and 1, m = 3. The rows are missed with 0.25^3 = 0.015625 and 0.75^3 = 0.421875, so D = 1.5625. Seen once: 3 * 0.75 * 0.0625 + 3 * 0.25 * 0.5625 = 0.5625, so S = 0.5625.

**Why this example?** Check it: with two rows and three draws either both are seen, and then one of them exactly once, or only one is seen. So D - 1 must equal S, and it does.

### Brute force

Keep 80 digits for each number. It is right, but slow, and nobody wants it inside a training loop.

### Optimal

Give each row a switch that is 1 when it was drawn. The switches depend on each other, but the average of their sum is still the sum of their averages. That gives 1 - (1-p)^m, and in the same way m p (1-p)^(m-1), because any one of the m draws can be the hit. With L = log1p(-p) the first is -expm1(mL) and the second m p exp((m-1)L), both exact to the last digits even at p = 1e-18.

## Writing The Solution

Read the input, call `rows_seen`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(g) and the extra space is O(g).

Common mistake: Writing 1 - p for a tiny p. A float has 16 digits, so 1 - 1e-17 is just 1 and the row vanishes.

**Averages add even when events are tangled; then protect the small numbers from the big 1.**
