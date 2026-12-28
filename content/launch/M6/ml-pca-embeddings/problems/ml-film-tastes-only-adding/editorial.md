## Problem

**Improve two tables without negative values, round by round, so that their product comes close to the table of counts.**

```text
Input         Output
1             0.324675
2 3 1 1 0.5   1.558442
4 2 0         0.779221
2 1 0         2.400000 1.200000 0.000000
1
1
1 1 1
```

The new H is 2.4, 1.2, 0. The third film was never watched, so its entry is multiplied by 0 at once.

## Understand The Problem

- `V` has members as rows and films as columns.
- `eps` is added to every entry below the line, never above it.
- The error is measured once, after the last round.

> **Note:** A factor above 1 means the product is still too small there, a factor below 1 means it is too big. At a perfect fit every factor is 1.

## Coming Up With The Solution

### Example 1: one member, one film

V = 6, W = 1, H = 2, eps = 0. H is multiplied by 6 / 2 = 3 and becomes 6. Now W times H is 6, so W is multiplied by 36 / 36 = 1 and stays 1. The error is 0 after one round.

**Why this example?** With single numbers you can see each factor as wanted over present.

### Brute force

Plain loops over members, films and tastes. A table of 300 by 200 with 8 tastes and 60 rounds needs over 100 million steps, too slow in Python.

### Optimal

Write each part as one array line. Below the line, multiply the small tables first: `W.T @ W` and `H @ H.T` are only k by k, so the big product W H is never built inside the loop. Multiplying positive numbers keeps every entry at 0 or above, so no clipping is needed. Copies protect the inputs.

## Writing The Solution

Read the input, call `split_tastes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps * m * n * k) and the extra space is O(m n).

Common mistake: Computing both new tables from the old ones. The second part must use the H just made, or the error is no longer sure to fall.

**Scale by wanted over present, one table at a time, and nothing can turn negative.**
