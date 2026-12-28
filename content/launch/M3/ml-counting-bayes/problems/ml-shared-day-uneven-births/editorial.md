## Problem

**For each class size, find the chance that at least two children share a birth day when days have different chances.**

```text
Input     Output
2         0.375000000 0.812500000 0.000000000 1.000000000
3 4       0.500000000 1.000000000
1 1 2
2 3 1 4
3 2
5 0 5
2 3
```

With chances 0.25, 0.25, 0.5, three children differ only if they use all three days. That product is 0.03125 and there are 6 orders, so 0.1875 stays clear and 0.8125 is shared.

## Understand The Problem

- `births` holds counts, so divide by their sum first.
- A day without births can never be used.
- One pass can answer all the sizes.

> **Note:** Equal days give the smallest chance of a match. Any unevenness makes it larger.

## Coming Up With The Solution

### Example 1: a small town

Take three days with chances 0.5, 0.3, 0.2 and two children. After day one: a[1] = 0.5, a[2] = 0. After day two: a[2] = 2 · 0.3 · 0.5 = 0.3, a[1] = 0.8. After day three: a[2] = 0.3 + 2 · 0.2 · 0.8 = 0.62. They share with 0.38 = 0.25 + 0.09 + 0.04.

**Why this example?** Two children can be checked straight from the squares.

### Brute force

Try every set of days the class could use. For 40 days that is already a million million sets.

### Optimal

Child by child fails, because the room left depends on which days are taken. Day by day works: a day is used by nobody or by one of the `k` children, so `a[k]` grows by `k * p * a[k - 1]`. Each day is one vector step, and each `a[k]` is itself a chance, so nothing overflows.

## Writing The Solution

Read the input, call `shared_day`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d * largest size), one vector step a day and the extra space is O(largest size).

Common mistake: Putting the average clash of two children into the formula for equal days. It is right for two and wrong from three on.

**When the people are alike and the days are not, walk over the days.**
