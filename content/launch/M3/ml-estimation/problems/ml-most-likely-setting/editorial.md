## Problem

**For each diary, find the model setting with the largest sum of log chances, and that sum.**

```text
Input             Output
2                 0.60000000 -3.36505834
coin 5            0.20000000 -10.43775165
1 0 1 1 0
wait 4
2.0 4.0 6.0 8.0
```

Three ones and two zeros give the product p · p · p · (1 - p) · (1 - p). It is largest at p = 0.6, and its log there is -3.365058.

## Understand The Problem

- The first word of a case tells which model the values follow.
- L is the natural log of the whole product, so nothing may be left out of it.
- A density can be above 1, so L can be positive for `wait` and `bell`.

> **Note:** This method is called maximum likelihood.

## Coming Up With The Solution

### Example 1: two quiet hours

Counts 1 and 3. L = 4 log λ - 2λ - log 1 - log 6. Its slope is 4/λ - 2, which is 0 at λ = 2. There L = 4 · 0.6931 - 4 - 1.7918 = -3.0192.

**Why this example?** It shows that log 6 plays no part in finding λ but still belongs to L.

### Brute force

Search for the setting by halving a range and add up n logs at every step. It works, but does 200 passes over the data.

### Optimal

The slope of L in p is ones/p - zeros/(1 - p), which is 0 at the mean. The count model gives the mean too, the wait model n/r - sum(x) = 0, so r is 1 over the mean. For the bell the centre is the mean, and v is the mean squared distance. Put these back into L; the sums are already there.

## Writing The Solution

Read the input, call `best_setting`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Computing 0 · log 0 when all coin values are equal. That piece is 0, but NumPy returns nan.

**Take logs, find where the slope is zero, and put the setting back.**
