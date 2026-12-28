## Problem

**Join the reports of sheds with different numbers of usable rows so that the result equals a run in one big shed.**

```text
Input          Output
1              0.060000 11.643600
4 1 2 1 0.01
3 1
0.00
1.00 2.00 1
1.00 2.00 1
1.00 2.00 1
1.00 6.00 1
```

The report of shed 0 is -4 and that of shed 1 is -12. Counted by rows, (3 · -4 + 1 · -12) / 4 = -6, which moves the weight to 0.06. The broken program takes -8.

## Understand The Problem

- Every report is a mean, so it has already lost the number of rows behind it.
- Only rows with `keep = 1` count, not all the rows dealt to a shed.
- The printed loss belongs to the weights after the last step.

> **Note:** In language models the same fault appears with padding: machines hold equal batches, but different numbers of real words.

## Coming Up With The Solution

### Example 1: two reports

Shed A has 5 usable rows and reports 2. Shed B has 1 usable row and reports 8. The six rows add up to 5 · 2 + 1 · 8 = 18, so the joined value is 3. The plain mean says 5.

**Why this example?** One lonely row pulled the plain mean up by 2, although it is only one sixth of the data.

### Brute force

Put all usable rows in one list and train there. It is right, but it needs all the data in one place, and as plain loops it takes 100 · 10,000 · 8 = 8 million inner steps.

### Optimal

A mean times its count is a sum, and sums can be added. Give each shed the share `count / total`, multiply its gradient by that share and add. A shed without usable rows gets share 0. Compute the shares once, use them in every step and again for the loss. If the total is 0, all shares are 0 and nothing moves.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · n · d) and the extra space is O(n · d).

Common mistake: Leaving out the empty sheds and then taking a plain mean of the others. A shed with one row still speaks as loudly as a shed with hundreds.

**Add sums and counts, and divide only once at the end.**
