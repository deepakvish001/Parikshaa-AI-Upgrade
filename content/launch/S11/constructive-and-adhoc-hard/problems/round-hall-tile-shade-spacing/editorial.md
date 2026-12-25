## Problem

**Put the shades on a ring so that close places get far shades, or say that it cannot be done.**

```text
Input   Output
2       2 4 1 3 5
5 2 2   -1
4 2 2
```

For 5 places the ring is 2 4 1 3 5 and back to 2: every neighbour differs by 2 or 3. For 4 places no order works.

## Understand The Problem

- Only pairs at ring distance 1 to `a − 1` matter.
- With `a = 1` or `b = 1` (or one place) every order is valid.
- The products can reach `10^10`.

> **Note:** A straight row allows n = a·b. The join of the ring makes that one size impossible.

## Coming Up With The Solution

### Example 1: thirteen places

Take n = 13, a = 3, b = 4. Since 13 > 12 we list remainders 3, 2, 1, 0: shades 4 8 12, then 3 7 11, then 2 6 10, then 1 5 9 13. Inside a class neighbours differ by 4. Across a join, such as 12 and 3, or 13 and 4, the difference is 9. Places two apart, such as 8 and 3, differ by 5.

**Why this example?** 13 is one more than a·b, the tightest ring that exists, so every join is close to the limit.

### Brute force

Try every shade place by place and go back when the rule breaks. This is factorial and stops at about ten places.

### Optimal

Suppose a, b ≥ 2 and n > 1. The shades 1..b differ by less than b, so their places are pairwise at least `a` apart: that needs n ≥ a·b. If n = a·b, those places are exactly every a-th place. The same holds for shades 2..b+1. The two sets share b − 1 places, so they are the same set, and shade b+1 would sit where shade 1 sits. So n must be larger than a·b. Then list the classes of remainder b−1, b−2, ..., 0, each in steps of b. Each class has at least a shades and the last one written has at least a+1. Two places fewer than a apart are either in one class (difference at least b) or in two neighbouring blocks, where the difference is a multiple of b plus one, and at least b+1.

## Writing The Solution

Read the input, call `shadeRing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-hall-tile-shade-spacing-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using the rule of a straight row, `n ≥ a·b`, or listing the classes from 0 upwards.

**Bound the answer with the b smallest values, then fill class by class.**
