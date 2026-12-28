## Problem

**Find the divisor whose variance estimate has the smallest mean squared error for a known list, with its bias and variance.**

```text
Input               Output
2                   2.000000000 -0.500000000 0.250000000 0.500000000
2 2                 3.000000000 0.000000000 0.000000000 0.000000000
0.000 2.000
3 4
5.500 5.500 5.500
```

S is 0 or 2 with equal chance, so its mean is 1 and the mean of its square is 2. The best divisor is 2 / (1 · 1) = 2.

## Understand The Problem

- The list is the whole truth, so its variance uses divisor `m`.
- The bias is negative at the best divisor: the estimate is a bit small on purpose.
- The error is the squared bias plus the variance.

> **Note:** For a bell curve the best divisor is `n + 1`. Dividing by `n - 1` removes the bias but is never the best here.

## Coming Up With The Solution

### Example 1: two heaps, three days

Values 0 and 2, `n` = 3. S is 0 in 2 of 8 draws and 8/3 in the other 6. Its mean is 2 and the mean of its square is 16/3. So c = (16/3) / 2 = 8/3, less than `n`.

**Why this example?** Two heaps have the lightest tails there are, so little needs to be given up to bias.

### Brute force

List all `m^n` draws and work out S for each. Four values and ten days are already a million draws.

### Optimal

Put u = 1 / c. The error is u²·E[S²] - 2uσ²·E[S] + σ⁴, lowest at u = σ²·E[S] / E[S²]. Here E[S] = (n - 1)σ². With μ₄ the mean fourth power of the gaps, Var(S) = (n - 1)²·(μ₄ / n - σ⁴(n - 3) / (n(n - 1))), and E[S²] = Var(S) + E[S]². One pass over the list gives σ² and μ₄.

## Writing The Solution

Read the input, call `best_divisor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(m).

Common mistake: Working out the moments from raw powers. At values near a million the fourth powers pass 10²⁴ and the small gaps vanish.

**Accept a little bias when it takes away more variance.**
