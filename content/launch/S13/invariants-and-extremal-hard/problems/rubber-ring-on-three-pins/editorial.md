## Problem

**Find three pins so that the ring through them has at most `k` pins inside and at most `n - 3 - k` outside.**

```text
Input   Output
7 2     1 3 5
4 0
7 6
7 4
0 1
5 7
2 6
6 6
```

Pins 1 and 3 are neighbours on the border. Pins 2 and 7 see them under the two widest angles, then comes pin 5. So the ring through 1, 3, 5 holds 2 and 7.

## Understand The Problem

- Pins on the ring count for neither side.
- Many answers can be right.
- The promise keeps every border edge free of a third pin.

> **Note:** The centre of the ring may be far outside the board.

## Coming Up With The Solution

### Example 1: a flat triangle and two pins

Let A = (0, 0) and B = (10, 0), with pins (5, 1), (5, 5) and (5, 20). The angles at which they see AB are about 157, 90 and 28 degrees. For k = 1 take the second pin (5, 5). The ring through A, B and (5, 5) has (5, 1) inside and (5, 20) outside.

**Why this example?** With all pins on one side of AB, the order of the angles is the order in which a growing ring takes the pins.

### Brute force

Every triple with a full count is n^4 steps. Even one count for each third pin of a fixed edge is 2.5 billion.

### Optimal

Look at an extreme pair: an edge AB of the outer border. All other pins are on one side. On that side, pins on the ring through A, B, Q see AB under one fixed angle, pins inside under a wider one, pins outside under a narrower one. So sort by the angle and take place `k + 1`. Pins with equal angles lie on the same ring and hurt nobody. Compare angles by the cotangent, dot product over cross product.

## Writing The Solution

Read the input, call `threePins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rubber-ring-on-three-pins-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: starting with any two pins. On the other side of the line the angle rule turns around.

**Start from an extreme object: at the border, a two-sided question has only one side.**
