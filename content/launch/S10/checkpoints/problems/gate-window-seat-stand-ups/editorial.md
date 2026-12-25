## Problem

**Count how many times seated passengers must stand up while everybody boards.**

```text
Input   Output
5       2
3 B
3 A
3 D
3 E
7 F
```

Seat `3 A` is at the window, and `3 B` is already taken, so one person stands. Seat `3 E` has the taken seat `3 D` between it and the aisle, so one more. The total is 2.

## Understand The Problem

- A passenger is affected only by their own row and their own side.
- Only people nearer to the aisle than the new seat stand up.
- One person can stand up twice, and each time counts.

> **Note:** There are only six seats in a row, so very little needs to be remembered for a row.

## Coming Up With The Solution

### Example 1: one side of a row filled from the aisle

Take the order `5 C`, `5 B`, `5 A`. `C` sits freely. For `B` the person in `C` stands: total 1. For `A` both `B` and `C` stand: total 3. The person in `C` stood up two times.

**Why this example?** It shows that we count stand-ups and not different people.

### Brute force

For every passenger, look at all earlier passengers and count the ones in the way. With 60000 passengers that is about 1.8 billion pairs, too slow.

### Optimal

Store a bitmask of six bits for every row. For a new passenger, the seats that matter are fixed by the letter: `B` and `C` for `A`, `C` for `B`, `D` for `E`, `D` and `E` for `F`, and none for `C` and `D`. Count how many of those bits are set, then set the bit of the new seat. Each passenger costs a constant amount of work.

## Writing The Solution

Read the input, call `standUps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gate-window-seat-stand-ups-run]]

The time complexity is O(p) and the extra space is O(rows).

Common mistake: counting everybody on the same side. A passenger at the window does not stand up for someone who sits nearer to the aisle.

**When only a few old items can matter, store just those in a tiny mask.**
