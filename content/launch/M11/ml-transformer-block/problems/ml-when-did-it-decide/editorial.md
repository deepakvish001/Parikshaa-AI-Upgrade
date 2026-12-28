## Problem

**Read a transformer's answer after every block, find where it was decided for good, and split the final lead among the blocks.**

```text
Input     Output
1         2
2 1 2 3   0.821408 0.154286 0.821408
2 0       0.999995 -1.499993 1.499993 1.000000
0 1
3 1
1 1
0.5 0
1 0
0 1
-1 -1
```

The readings are 0, 1, 0, so the answer is settled only after desk 2. The parts 1, -1.5, 1.5 and 1 add up to the final gap of 2.

## Understand The Problem

- `R[j]` holds sums, not single additions; the row a desk added is `R[j] - R[j - 1]`.
- The decision looks back from the end, so an early lucky reading does not count.
- The shares are signed: a desk may work against the final answer.

> **Note:** The shares are exact only because the scale is frozen. Without that, taking one desk away would also change the scale of all the others.

## Coming Up With The Solution

### Example 1: four readings

Say the readings are 5, 2, 5, 5. The final answer is 5. Row 0 is right, but row 1 is not, so the decision is at 2. If the gap is 1.5 and the parts give 0.4, -0.6 and 1.2, the shift must give 0.5.

**Why this example?** It shows the change of mind and a check that costs nothing: the sum.

### Brute force

Take each place and each desk alone, with plain loops over all answers. With 13 tables, 60 places, 1,000 answers and 48 numbers that is 37 million products.

### Optimal

Read all tables in one matrix product. Compare every reading with the last one; the last difference, plus one, is the desk. The final row is `R[0]` plus the differences of neighbours, and taking off the mean respects sums. Divide each part by the final scale, multiply by `g`, and take its product with `U[A] - U[B]`. The shift adds `b` times the same direction.

## Writing The Solution

Read the input, call `when_decided`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L n V d) and the extra space is O(L n V).

Common mistake: Dividing each part by the scale of its own table. Each share looks fine alone, but they no longer add up to the gap.

**Where only sums and a fixed scale are left, every part can be billed exactly.**
