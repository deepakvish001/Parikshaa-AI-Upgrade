## Problem

**Find the best mix of ridge models by guesses for hidden villages, without training a model for each village.**

```text
Input         Output
1             4.472136 5.338539
4 1 2 2 1 2   1.000000 0.000000
2.0 6.0       8.000000
1.0 4.0 0
1.0 6.0 1
1.0 4.0 0
1.0 10.0 1
2.0
```

The first adviser misses by 0, 4, 0 and 8, the second by 2, 5, 2 and 9. Any mix with the second is worse, so the weights are 1 and 0.

## Understand The Problem

- A whole village is hidden at once, not one field.
- The weights use fair guesses; the final answers use advisers trained on all rows.
- Weights are never negative and add up to 1.

> **Note:** Guesses for rows an adviser has seen always favour the least careful one. Weights made from them are of no use.

## Coming Up With The Solution

### Example 1: one village with one field

Two fields x = 1 with yields 4 and 10, λ = 1. Trained on both: 14 / 3, so the first miss is 4 - 14/3 = -2/3. Its block of H is 1/3, and -2/3 / (1 - 1/3) = -1. Training on the other field alone gives 10 / 2 = 5, a miss of -1 too.

**Why this example?** The numbers are small enough to see both ways meet.

### Brute force

Train for every village and adviser again. With 400 villages that is 2400 systems with up to 400 unknowns, each after adding up almost all rows.

### Optimal

Put the fair guesses f of village v in place of its yields. Training on all rows then gives the same adviser, so f = (Hy) at v + H_vv (f - y_v). With e = y_v - f and r = y - Hy this is (I - H_vv) e = r_v. One SVD of X gives H for all λ. For weights that add up to 1 the miss of the mix is the mix of the misses E, so try each set S of positive weights: w is proportional to the solution z of (EᵀE + μI) z = 1 on S, and the best set without a negative value wins.

## Writing The Solution

Read the input, call `blend_advisers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d · min(n, d) + B · Σ m_v^3 + 2^B · B^3) and the extra space is O(n · d).

Common mistake: Dividing by 1 - h_ii. It hides one field while its village still teaches.

**One training knows the answer of every training with a group left out.**
