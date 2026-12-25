## Problem

**Over all whole x and y with a·x + b·y = d, find the smallest max(|x|, |y|).**

```text
Input    Output
3        2
3 5 16   2
3 7 1    -1
4 6 7
```

In the first case x = 2 and y = 2 both point forward. In the second, one crank must go backward. In the third no pair exists, because 4x + 6y is always even.

## Understand The Problem

- `x` and `y` are net turns and may be negative.
- The two helpers work in parallel, so the time is the larger of the two, not the sum.
- A solution exists only when `gcd(a, b)` divides `d`.

> **Note:** The answer can be about 5·10^11, so it needs a 64-bit type.

## Coming Up With The Solution

### Example 1: cranks of 4 and 9 days

Take a = 4, b = 9, d = 23. One solution is x = -1, y = 3, which costs 3. The others are x = -1 + 9k and y = 3 - 4k. For k = 1 it is x = 8, which costs 8, and for k = -1 it costs 10. So 3 minutes.

**Why this example?** The best pair uses one crank backward, so looking only at turns that are not negative would miss it.

### Brute force

Try 0, 1, 2 minutes and check whether one crank at exactly that many turns lets the other fit. The answer can be hundreds of billions, so this never finishes.

### Optimal

Divide `a`, `b`, `d` by the gcd. Find `x0` with a modular inverse of `a` modulo `b`, then `y0 = (d - a·x0) / b`. All solutions are `x0 + k·b` and `y0 - k·a`. Now `max(|x|, |y|) = (|x + y| + |x - y|) / 2`. As `k` moves by one, `x - y` moves by `a + b` while `x + y` moves by only `|b - a|`. So the sum is smallest where `x - y` crosses zero. Try the floor of that `k` and the next one.

## Writing The Solution

Read the input, call `leastMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-cranks-date-ring-run]]

The time complexity is O(log(a + b)) per case and the extra space is O(1).

Common mistake: in C++ or Java, dividing a negative number rounds toward zero, not down. Use a floor division.

**When two absolute values are summed, the steeper one decides where the minimum is.**
