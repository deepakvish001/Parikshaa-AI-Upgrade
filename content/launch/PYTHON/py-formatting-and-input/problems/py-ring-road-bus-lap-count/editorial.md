## Problem

**After each move on a ring of stops, which lap and stop is the bus on, and how far ahead is stop 0?**

```text
Input     Output
5 3       1 2 3
7 -9 -3   -1 3 2
          -1 0 0
```

The position goes 7, -2, -5. With 5 stops, 7 is lap 1 stop 2. Position -2 is in lap -1 at stop 3, so 2 stops are ahead. Position -5 is stop 0 of lap -1.

## Understand The Problem

- The position can be far below zero.
- The lap is rounded down, not toward zero.
- The stop and the stops ahead are never negative.

> **Note:** when the bus stands at stop 0, `ahead` is 0, not `m`.

## Coming Up With The Solution

### Example 1: a bus that backs up

Take 8 stops and a position of -11. `-11 // 8` is `-2`, because -1.375 is rounded down. The stop is `-11 - (-2 * 8)`, which is 5. To reach stop 0 the bus needs 3 more stops, and `11 % 8` is indeed 3.

**Why this example?** a value below minus one full round shows how rounding down differs from cutting off the fraction.

### Brute force

Divide the size of the position by `m`, then handle negative positions in separate branches: flip the lap, subtract one if something is left over, and take the stop from the other side. It works, but each branch is a chance to be off by one.

### Optimal

In Python `x // m` rounds down, and `x % m` has the sign of `m`, so for a positive `m` it is always between 0 and `m - 1`. These are exactly the lap and the stop. The stops ahead are what must be added to `x` to make it divisible by `m`, which is `-x % m`; it is 0 at stop 0 without any special case. Whole numbers in Python are exact at any size, so never pass through a float.

## Writing The Solution

Read the input, call `ring_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: using `int(x / m)`, which cuts toward zero and also loses digits for large positions.

**In Python, floor and remainder already agree on negative numbers, so use them directly.**
