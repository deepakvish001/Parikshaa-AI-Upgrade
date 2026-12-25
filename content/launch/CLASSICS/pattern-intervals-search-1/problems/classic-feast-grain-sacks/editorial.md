## Problem

**Choose at least k houses, no two next to each other, so the heaviest sack is as light as possible.**

```text
Input           Output
6 3             8
5 20 8 30 6 9
```

With sacks 5, 20, 8, 30, 6, 9 the choice of 5, 8 and 6 works. Below 8 only the sacks 5 and 6 can be used, which is two houses.

## Understand The Problem

- Only the heaviest chosen sack matters, not the total.
- Choosing more than `k` houses is allowed, but it never helps.
- `k` is at most `(n + 1) / 2`, so a choice always exists.

> **Note:** Turn the question around: instead of choosing houses first, choose the limit first and then ask whether it works.

## Coming Up With The Solution

### Example 1: seven houses

Take 4, 9, 3, 8, 2, 2, 7 and k = 3 with limit 4. Take house 1 (4), skip house 2, take house 3 (3), skip house 4, take house 5 (2). That is three houses, so limit 4 works.

**Why this example?** It shows that we take a house as soon as we can and then jump over its neighbour.

### Brute force

Try every set of k houses, drop those with neighbours, and keep the lightest heaviest sack. The number of sets explodes and even 30 houses are too many.

### Optimal

If limit `m` works, every bigger limit also works. So binary search `m` between the smallest and the largest sack. To test `m`, scan left to right and take a house when its sack is at most `m`, then jump two places. Taking the earliest possible house is safe: it leaves the most room for the rest. The cost is `n` times about 20 rounds.

## Writing The Solution

Read the input, call `smallestLimit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-feast-grain-sacks-run]]

The time complexity is O(n log V), V is the largest sack and the extra space is O(1).

Common mistake: choosing houses from the lightest upward. One light house in the middle can block two houses that together were needed.

**When you must minimise the largest value, guess the value and check it.**
