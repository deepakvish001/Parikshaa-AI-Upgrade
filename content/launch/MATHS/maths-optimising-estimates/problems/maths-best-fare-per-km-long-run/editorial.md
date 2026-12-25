## Problem

**Find the highest rupees per kilometre of a stretch of at least `L` trips.**

```text
Input         Output
4 2           16 3
10 30 50 20
5 5 10 10
```

With `L = 2`, trips 2 and 3 collect 80 rupees over 15 km. That is 16/3, more than any other stretch.

## Understand The Problem

- The rate is total rupees over total kilometres, not the average of the single rates.
- A stretch may be longer than `L`, and a longer one can be better.
- The answer is an exact fraction, so no decimals are used.

> **Note:** `n · L` is about 2 million, but all stretches together are over a billion.

## Coming Up With The Solution

### Example 1: why a longer stretch can win

Take `L = 2` and rates per 10 km of 100, 50, 100. The first two trips give 150 over 20 km, which is 7.5. All three give 250 over 30 km, about 8.33. The best stretch has 3 = 2L − 1 trips.

**Why this example?** It is the longest length we ever need, and stopping one short would miss it.

### Brute force

Try every start and every end, and keep the best fraction. For 50000 trips that is about 1.25 billion stretches.

### Optimal

Take a stretch of `2L` or more trips. Cut it into two parts, each of at least `L` trips, with totals a, b and c, d. The whole rate (a+c)/(b+d) is a weighted mix of a/b and c/d, so it cannot beat both. So the better part is at least as good, and we repeat until the length is below `2L`. Try every start and lengths up to `2L − 1`. Compare `money · bottom > top · road` in 64-bit integers, and divide by the gcd only at the end.

## Writing The Solution

Read the input, call `bestRate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-best-fare-per-km-long-ru-run]]

The time complexity is O(n · L) and the extra space is O(1).

Common mistake: checking only stretches of exactly `L` trips, or using floating numbers to compare close rates.

**A combined ratio is never larger than the larger of its two parts.**
