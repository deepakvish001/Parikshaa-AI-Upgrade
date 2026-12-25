## Problem

**Choose exactly k lit stretches of allowed length, not touching, with the largest total.**

```text
Input              Output
7 2 2 3            14
4 -1 3 -5 2 6 -2
```

Stretches 1 to 3 and 5 to 6 give 6 and 8. No other pair of allowed stretches with a dark gap reaches more than 14.

## Understand The Problem

- A stretch has `a` to `b` enclosures.
- Stretches need a dark enclosure between them.
- The count must be exactly `k`, even if a stretch loses score.

> **Note:** A table over positions and counts is too large when both are 50000.

## Coming Up With The Solution

### Example 1: a short trail with one bad enclosure

Scores 5, -2, 5 with a = 1 and b = 3. With no price, lighting all three gives one stretch of 8, but two stretches give 10. With price 3 a stretch, two stretches give 4 and one stretch gives 5, so one is chosen.

**Why this example?** It shows how raising the price lowers the number of stretches.

### Brute force

Fill a table with the best total for each position and number of stretches, trying every last length. It needs billions of steps.

### Optimal

Let f(k) be the best total with exactly k stretches. It is concave, so there is a price per stretch at which k stretches are best. For a price, one pass computes the best total minus the price for each stretch: the stretch ending at i starts after j, where j lies in a window that slides with i, so a deque keeps the best start. Keep the larger count on ties, binary search the largest price that still uses at least k, and add price times k to its total.

## Writing The Solution

Read the input, call `bestGlow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exactly-k-glowing-stretches-of-run]]

The time complexity is O(n log S), S is the sum of all |v[i]| and the extra space is O(n).

Common mistake: Ignoring ties. When several counts give the same total at one price, k may be in the middle of them.

**An exact count can often be traded for a price per item.**
