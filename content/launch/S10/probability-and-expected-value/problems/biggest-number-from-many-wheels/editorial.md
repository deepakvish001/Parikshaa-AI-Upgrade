## Problem

**Find the expected largest number shown by the wheels.**

```text
Input   Output
2       249561093
2 1 6
2 3 4
```

The wheels show 1 or 6, and 3 or 4. The maximum is 3, 4, 6 or 6, and the average is 19/4.

## Understand The Problem

- The wheels are independent.
- Sectors are equally likely, so a repeated number is more likely.
- Only the numbers on sectors can be the prize.

> **Note:** "At most v" is easy because every wheel must obey it on its own.

## Coming Up With The Solution

### Example 1: two small wheels

Wheels {2, 5} and {3, 3}. At most 2 has chance 1/2 · 0 = 0. At most 3 has chance 1/2 · 1 = 1/2. At most 5 has chance 1. The answer is 3 · 1/2 + 5 · 1/2 = 4.

**Why this example?** It shows a wheel that keeps the chance at zero for small values.

### Brute force

Try all combinations of sectors. Their number is the product of all m_i, which is astronomical.

### Optimal

P(max ≤ v) is the product over wheels of (sectors at most v) / m_i. Sort all sectors by number. When one sector enters, only one factor changes: multiply by the new count and divide by the old one using modular inverses. Count wheels that still have no sector apart, because zero cannot be divided out. After each step add v times the change of the chance.

## Writing The Solution

Read the input, call `biggestPrize`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:biggest-number-from-many-wheel-run]]

The time complexity is O(S log S), S is the number of sectors and the extra space is O(S).

Common mistake: dividing by a factor that is zero, or forgetting that wheels with nothing yet make the chance zero.

**For a maximum, multiply the "at most v" chances and sweep v upwards.**
