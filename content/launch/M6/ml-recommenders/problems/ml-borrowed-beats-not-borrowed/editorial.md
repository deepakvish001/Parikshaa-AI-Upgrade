## Problem

**Go once through lessons of the form "this before that", move three rows each time, and measure how well the order holds at the end.**

```text
Input           Output
1               0.693147 1.000000
1 2 1 1 0.5 0   2.000000
2               1.500000
1               0.500000
1
0 0 1
1 0
```

Equal scores give the loss log 2 = 0.693147 and push the taken comic up as much as the left one down.

## Understand The Problem

- The loss of a lesson is measured before its own move, but after all earlier ones.
- The order score uses `took`, not the lessons, and the final numbers.
- Every student has the same say, however many comics were taken.

> **Note:** Only the lead matters, so adding the same amount to all scores of a student changes nothing. The numbers are good for ordering, not for guessing stars.

## Coming Up With The Solution

### Example 1: one number each

Let p = 1, taken 0, left 1, rate 1, no penalty. The lead is −1, the loss 1.313, g = 0.731. The new p is 1 − 0.731 = 0.269, the taken comic 0.731, the left one 0.269. The lead is now 0.124.

**Why this example?** One step turns the order, and p shows how the old values are used.

### Brute force

Compare all pairs of comics per student: up to 62,500 pairs times 300 students is almost 19 million comparisons.

### Optimal

Copy the student's row and take the gap of the two comics before writing anything. Then $g = 1 / (1 + \exp(x))$, with $x$ capped so the exponential stays finite. Keep the leads and compute the losses at the end with `logaddexp(0, -x)`. For the order, sort a student's left scores; two binary searches per taken score give the number below and the number up to equal, and half their sum is the points.

## Writing The Solution

Read the input, call `learn_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s f + students * comics log comics) and the extra space is O((students + comics) f).

Common mistake: Writing `p = P[u]` and then changing `P[u]` in place. The name `p` changes too, and both comics move by the wrong row.

**For a ranking, learn from differences and guard the logarithm.**
