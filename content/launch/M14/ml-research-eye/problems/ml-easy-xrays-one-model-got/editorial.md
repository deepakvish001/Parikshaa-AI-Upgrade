## Problem

**Compare two models that read different X-rays: the raw gap, the gap on a common mix, and the range of the gap over everything.**

```text
Input   Output
1       -0.10000000 0.88888889 0.33333333 0.18518519 0.29629630
9 1
0 1 1
1 1 1
1 1 1
1 1 0
0 2 1
0 2 0
0 2 0
1 2 0
0 5 0
```

Both shared groups have a gap of 1/3 for A, so any mix of them gives 1/3, while the raw gap says -0.1.

## Understand The Problem

- A group is a full row of conditions, not one column of it.
- Both models get the same weights `n_g`, the reads of A and B together.
- `low` and `high` use all groups, also those seen by one model only.

> **Note:** This is Simpson's paradox. The model that gets the harder pile looks worse even when it is better in every single group.

## Coming Up With The Solution

### Example 1: two groups of clear and blurred X-rays

Clear: A 9 of 10, B 80 of 100. Blurred: A 50 of 100, B 4 of 10. Raw: A 59/110 = 0.536, B 84/110 = 0.764. Inside both groups A leads by 0.1, so the same-mix gap is +0.1.

**Why this example?** The raw gap is large and has the wrong sign, only because A got the blurred pile.

### Brute force

For every X-ray collect all X-rays with the same conditions and take the shares again. With 40,000 X-rays that is 1.6 billion comparisons.

### Optimal

`np.unique` over rows numbers the groups. One `bincount` on `2 * group + model` counts the reads, a second one weighted by `right` counts the right answers. The averages of A and B are separate sums, so the smallest gap puts 0 in every hole of A and 1 in every hole of B; the largest gap does the opposite.

## Writing The Solution

Read the input, call `fair_gap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c n log n) and the extra space is O(c n).

Common mistake: Dropping the groups that only one model read and then speaking about all X-rays. `fair` is a statement about the shared groups only.

**Compare like with like, and say how much you could not compare.**
