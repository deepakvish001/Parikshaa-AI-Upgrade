## Problem

**Find the smallest and largest chance that at least k of n models are right, over all ways their mistakes can go together.**

```text
Input         Output
2             0.400000000 0.900000000
3 2           0.050000000 0.200000000
0.6 0.6 0.6
3 2
0.9 0.1 0.1
```

In case 1 the colour of three models is 1.8; two layers of it cover 0.9 of the strip, and nothing is wasted.

## Understand The Problem

- A pattern gives a chance to each of the 2^n sets of right models.
- Only the single chances are fixed, so independence is one pattern of many.
- The panel is blocked when `n - k + 1` or more models are wrong.

> **Note:** Three models of 60 percent can vote right 90 percent of the time, or only 40. What makes a panel good is where its models fail, not only how often.

## Coming Up With The Solution

### Example 1: one star and three helpers

p = 0.9, 0.3, 0.2, 0.1 and k = 2. The whole sum gives 1.5 / 2 = 0.75. Without the star each good place still needs one helper: 0.6 / 1 = 0.6. So high is 0.6: the helpers never overlap and the star stands behind them.

**Why this example?** The whole sum is too hopeful here, because the star cannot count twice at one place.

### Brute force

Give each of the 2^n patterns a chance and solve a linear programme. It proves the answer for small panels and is hopeless for 30 models.

### Optimal

If V is the good part, then without any `j` models it still needs `k - j` layers, so $(k - j) V$ is at most the sum of the rest. That is tightest without the `j` largest. The limit is reached: let model `i` colour $\min(p_i, V)$ of the good part. At the best V these add up to at least $kV$, and laying them one after another, going round at the end, gives every place its `k` layers. `low` is the same with wrong models.

## Writing The Solution

Read the input, call `vote_range`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Taking "all fail together" as the worst case. That wastes mistakes: more wrong models than needed on some places, none on others.

**A bound is an answer only when you can also build the case that meets it.**
