## Problem

**Fit the loss law to the pilots, then choose the allowed plan with the lowest predicted loss.**

```text
Input              Output
2                  2 2.300000000 0.000000000
4 4 0.5 0.5        0 0.000000000 0.000000000
6e12 1e6 1 1.6e8
1e4 1e4 5
1e6 1e4 4.1
1e4 1e6 3.2
1e6 1e6 2.3
5e5 2e6
1e6 1e6
4e6 2.5e5
1e7 1e7
3 2 0.5 0.5
6e12 1e6 1 1.6e8
1e4 1e4 5
1e6 1e4 4.1
1e4 1e6 3.2
1e8 1e4
2e7 1e5
```

The four pilots sit exactly on E = 2, A = 100, B = 200. Of the plans, the first wants more tokens than the lab may read and the last wants a hundred times the flops; of the two left the second predicts 2.3.

## Understand The Problem

- `R · U` is the most tokens a run may read; a plan reading fewer is fine.
- A limit met with equality is allowed.
- The error of the fit does not depend on the plans; print it even when no plan is allowed.

> **Note:** With fixed powers the law is linear in its unknowns; only the powers would make the fit hard.

## Coming Up With The Solution

### Example 1: two plans of one budget

Law $2 + 100 / \sqrt{N} + 200 / \sqrt{D}$, flops 6e12. Plan (5e5, 2e6) predicts 2 + 0.141 + 0.141 = 2.283 and plan (1e6, 1e6) predicts 2.3. With 4e6 readable tokens the first wins; with 1e6 only the second is allowed.

**Why this example?** It shows the data limit taking away the plan the law likes best.

### Brute force

Normal equations on 3 columns, solved by hand, then a loop over the plans. It costs O(k + p) too, and it passes here, but the normal equations lose digits when the columns have very different sizes.

### Optimal

Make the columns 1, $N^{-\alpha}$ and $D^{-\beta}$ and call least squares; the fitted values give the error. Make the same columns for the plans and multiply once. Build the three limits as boolean arrays, join them with and, put infinity where a plan is not allowed, and take the first index of the smallest value.

## Writing The Solution

Read the input, call `pick_plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k + p) and the extra space is O(k + p).

Common mistake: Leaving out the floor E. The law then thinks a larger model always gets close to zero loss.

**Fit once on pilots, predict all plans in one product, and let the limits decide which ones count.**
