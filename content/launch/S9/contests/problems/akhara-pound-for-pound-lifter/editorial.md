## Problem

**Find the pahalwan with the largest exact ratio of weight lifted to body weight, with ties going to the lighter one.**

```text
Input        Output
3            3
100 150 90
80 100 60
```

The three scores are 1.25, 1.5 and 1.5. The last two are equal, and the third pahalwan weighs 60 grams against 100 grams, so he is chosen.

## Understand The Problem

- `lift[i]` and `weight[i]` belong to the same pahalwan.
- The score is a true fraction, not a rounded decimal.
- Equal scores are settled by weight first and by number second.

> **Note:** The values reach 10^9, so two different scores can be closer than a double can tell apart.

## Coming Up With The Solution

### Example 1: three lifters and one new leader

Take lifts 5, 7, 9 and weights 4, 5, 7. Compare the second with the first: 7 times 4 is 28 and 5 times 5 is 25, so the second leads. Compare the third with the second: 9 times 5 is 45 and 7 times 7 is 49, so the leader stays.

**Why this example?** All three scores are near 1.3, so guessing by eye fails, while the products settle each comparison at once.

### Brute force

Keep every score as an exact fraction object and sort. It is right, but it builds big objects and computes common divisors that we never need.

### Optimal

Both weights are positive, so multiplying the two sides of a comparison by them keeps its direction. Compare `lift[i] * weight[best]` with `lift[best] * weight[i]`. Each product is at most 10^18, which fits in a signed 64-bit integer. Keep one best index and replace it only if the new score is larger, or equal with a smaller weight. Because we move from left to right and ignore full ties, the smallest number survives.

## Writing The Solution

Read the input, call `strongest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:akhara-pound-for-pound-lifter-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: dividing first and comparing doubles, or multiplying two 32-bit values.

**To compare fractions, multiply across and stay in integers.**
