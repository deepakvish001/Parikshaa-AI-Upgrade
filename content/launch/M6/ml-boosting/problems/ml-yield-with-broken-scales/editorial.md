## Problem

**Predict the true yield of new farms when a quarter of the training yields are wildly wrong.**

```text
Input      Output
1          20.0000
0 10 3 1   40.0000
10 20      20.0000
80 40
20.5 200
70.5 40
30 20
90 0
10 20
80 40
30 20
70.5 40
20.5
90
30
```

The 200 and the 0 are single farms against several that agree. The middle value of the low readings is 20 and of the high ones 40.

## Understand The Problem

- The bar is measured against true yields, not against the register.
- Broken scales err mostly upwards, so a mean is pulled up everywhere.
- The effects add up, one reading each.

> **Note:** Throwing out large numbers helps only in part: three times 20 is 60, which looks like a good farm.

## Coming Up With The Solution

### Example 1: one leaf of five farms

Misses in a leaf are 2, 3, 4, 90 and 400. The mean is 99.8, the median 4. With rate 0.1 the leaf moves by about 10 or by 0.4.

**Why this example?** Three good farms outvote two broken ones only when votes count, not sizes.

### Brute force

Add one-cut rules in plain Python, each found from the signs in 20 bands of every reading. It passes on small districts, but loops over all farms in every round.

### Optimal

The slope of the absolute loss is the sign of the miss, so every farm pulls with strength 1. Start at the median. In each round, bin counts give the best cuts for the signs, and each leaf of a two-level tree adds a tenth of its median miss. Leaves keep at least 4 percent of the farms, so broken scales stay the minority. After 300 rounds the small steps have built each effect.

## Writing The Solution

Read the input, call `predict_yield`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds · p · n) and the extra space is O(n · p).

Common mistake: Fitting signs but filling the leaves with means. The bad numbers then enter through the leaves.

**Choose the loss by what you want a wrong answer to be able to do.**
