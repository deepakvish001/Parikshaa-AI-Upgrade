## Problem

**Fit one bell curve to a crowd with several bumps, once with measure A by formula and once with measure B from a list.**

```text
Input     Output
1         0.000000000 34.655446902 1 0.287682072
2 3
3 -20 1
1 60 1
0 35
-20 1
60 1
```

A chooses the centre 0 and spread 34.655, a hill over both towns whose middle is empty. B chooses the curve on the bigger town and pays only log(1 / 0.75).

## Understand The Problem

- `people` are counts, so divide them by their sum first.
- Spreads are standard deviations; square them before you average.
- B is not symmetric with A: its average runs over the hill, not over the crowd.

> **Note:** A is the KL divergence from $p$ to $q$, which maximum likelihood makes small. B is the other direction, used in variational inference.

## Coming Up With The Solution

### Example 1: two small towns

Two people at centre 0 and two at centre 4, spread 1 each. The mean is 2. The variance is 1 inside a town plus 4 between towns, so 5, and $s$ is 2.236.

**Why this example?** Forgetting the 4 would give a spread of 1, a hill standing where nobody lives.

### Brute force

Search $m$ and $s$ with numerical sums, and test each ready curve with three plain loops. At 3,000 town and curve pairs that is 3.6 million exponentials.

### Optimal

The part of A that changes is $\log s$ plus the average of $(x - m)^2$ over $2 s^2$. The slope in $m$ is 0 at the mean. The slope in $s$ is 0 when $s^2$ equals the average squared distance, which is $\sum_k w_k (r_k^2 + (c_k - m)^2)$. For B, compute every town's log term on the grid, take out the largest, and add the rest with `exp`. The constant $\sqrt{2 \pi}$ cancels.

## Writing The Solution

Read the input, call `fit_hill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(C K) and the extra space is O(C K).

Common mistake: Computing $p(x)$ first and its logarithm later. Forty spreads away $p$ is 0 on the computer, and B becomes infinite.

**A covers everyone, B picks one home.**
