## Problem

**Given the taste, find the chance that cook j made the dal.**

```text
Input     Output
3 4       1 3
2 1 1     9 17
10 40 0   -1
1 3 1 1   1 1
1 3 1 0
3 3 3 1
2 3 2 1
```

For question 1, the salty weights are 20, 40 and 0, so cook 1 has 20 of 60, which is `1 3`. Cook 1 cooks half of the days, but salty dal points away from this cook.

## Understand The Problem

- `w[i]` says how often cook `i` is picked before anyone tastes.
- `p[i]` says how often this cook's dal is salty.
- For `s = 0` use the chance `100 - p[i]`.

> **Note:** P(salty, given cook j) is not the same as P(cook j, given salty). The question asks the second one.

## Coming Up With The Solution

### Example 1: two cooks and one salty bowl

Cook A works 9 days and spoils 10 percent. Cook B works 1 day and spoils 90 percent. Out of 1000 days, A makes 900 and gives 90 salty ones; B makes 100 and gives 90. A salty bowl is from B with chance 90 out of 180, so one half, not 90 percent.

**Why this example?** A rare cook who often fails and a common cook who seldom fails come out even.

### Brute force

For every question add the weights of all cooks from `l` to `r`. That is about 1000000000 additions at the limits.

### Optimal

By Bayes the chance is `w[j] * t[j]` over the sum of `w[i] * t[i]` for the cooks on duty, where `t` is `p` or `100 - p`; the total of `w` and the 100 cancel. Keep running totals for both tastes, subtract for each question, and reduce by the gcd.

## Writing The Solution

Read the input, call `whoCooked`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-salty-dal-which-cook-run]]

The time complexity is O(n + q log V) and the extra space is O(n + q).

Common mistake: ignoring `w` and comparing only the `p` values. That forgets how often each cook is in the kitchen.

**Weigh each cause by how common it is and how well it explains what you saw.**
