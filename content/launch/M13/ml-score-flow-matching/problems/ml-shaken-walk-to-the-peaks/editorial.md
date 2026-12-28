## Problem

**Walk grains with given noise along the arrow of a blurred mixture, level by level, and say which place each one ended at.**

```text
Input            Output
1                4.080000
1 1 1 1 1 0.64   1.000000
1
3
1
0
4
0.5
```

The blurred variance is 4, so the arrow at 4 is -1. The new position is 4 - 0.32 + 0.4 = 4.08. There is one place only, so its share is 1.

## Understand The Problem

- The blur adds to the variance: `var + sigma^2`, not `var + sigma`.
- The shares at the end use the density without blur.
- The step on a level is scaled by the square of its blur.

> **Note:** Without the noise all grains would climb to the nearest peak and stay. The noise makes the crowd look like the density and not only like its top.

## Coming Up With The Solution

### Example 1: two inkwells on a ruler

Centres -1 and 1, equal weights, blurred variance 1, a grain at 1. The logs are -2 and 0, so the chances are 0.119 and 0.881. The pulls are -2 and 0, so the arrow is -0.238.

**Why this example?** Even at a centre the arrow is not 0, because the other place still pulls a little.

### Brute force

Walk grain by grain and place by place. The result is the same, but 40,000 noise numbers times 8 places in plain Python is slow.

### Optimal

The gradient of a log of a sum is the sum of the parts' gradients divided by the sum, so each place's own arrow counts with the chance that the grain came from it. Compute the logs of weight times density for a whole `(n, K)` table, keep the constant with `d / 2` times the log of the variance, take off each row's maximum, then use `exp` and divide. An `(n, K, d)` array of ways to the centres gives all arrows at once.

## Writing The Solution

Read the input, call `shaken_walk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L T n K d) and the extra space is O(n K d).

Common mistake: Dropping the normalising constant because it cancels for one Gaussian. In a mixture the places have different variances, so it stays.

**Average the pulls by chance, and find the chances in logs.**
