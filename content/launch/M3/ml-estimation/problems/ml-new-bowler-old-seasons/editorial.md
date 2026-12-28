## Problem

**Update a belief about a bowler's chance with the balls seen, then give its mean, its highest place and the chances for the next balls.**

```text
Input              Output
2                  0.50000000 0.50000000 0.40000000 0.70000000
1.0 1.0 1 2 2 1    0.10000000 0.05555556 0.10000000 0.10000000
2.0 8.0 0 10 1 1
```

One wicket in two balls turns the flat belief into θ(1 - θ), so the mean stays 0.5. With a known chance of 0.5, one wicket in two balls would have chance 0.5; here it is only 0.4.

## Understand The Problem

- `a` and `b` are not balls that were bowled, but they act like wickets and misses seen earlier.
- The highest place can sit on the edge, at 0 or 1.
- "At least `k`" includes `k` itself.

> **Note:** The forecast is called the beta-binomial distribution.

## Coming Up With The Solution

### Example 1: a flat belief, two balls ahead

Start with a = b = 1 and nothing seen. The first ball has chance 1/2. After a wicket the belief has mean 2/3, so two wickets have chance 1/2 · 2/3 = 1/3. No wicket has 1/3 too, and so one wicket has 1/3.

**Why this example?** All three results are equally likely, far from the 1/4, 1/2, 1/4 of a fair coin.

### Brute force

Walk ball by ball and keep the chance of every count. For 100,000 balls that is five billion steps.

### Optimal

The new curve has powers A = a + wickets and B = b + misses in place of a and b. Neighbouring counts differ by a short factor, so add up the logs of the factors. Take away the largest log, use exp, and divide by the sum. No tiny number is ever the starting point.

## Writing The Solution

Read the input, call `bowler_forecast`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(m).

Common mistake: Using the mean as if it were the true chance. Then long good or bad spells look far too rare.

**Average the forecast over the belief; do not forecast from the average.**
