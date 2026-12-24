## Problem

**Count the rooms with more doors than the average of their neighbours.**

```text
Input   Output
4 4     1
1 2
1 3
2 3
1 4
```

Room 1 has 3 doors and its neighbours have 2, 2 and 1, an average of 5/3. So it counts. Rooms 2 and 3 have 2 doors against an average of 2.5, and room 4 has 1 door against 3.

## Understand The Problem

- Doors of a room are its degree.
- The average is taken over the neighbouring rooms only.
- Equal to the average does not count.

> **Note:** With `d` neighbours and sum `s`, `d > s / d` is the same as `d * d > s`.

## Coming Up With The Solution

### Example 1: a room with two leaves and a bridge

Take corridors 1-2, 1-3 and 3-4. The doors are 2, 1, 2, 1. Room 1 has neighbour sum 1 + 2 = 3, and 2 * 2 = 4 is larger, so it counts. Room 3 also has sum 3 and counts. Rooms 2 and 4 have 1 * 1 against 2. The answer is 2.

**Why this example?** It shows one sum for each room, built from both ends of every corridor.

### Brute force

For each room, search all corridors for neighbours and again for their doors. That is billions of steps at the largest size.

### Optimal

First pass: count the doors. Second pass: for each corridor `u v`, add the doors of `v` to the sum of `u` and the other way round. Then test `d * d > s` for each room. A room with no door gives `0 > 0`, which is false. The square can reach 10^10, so use 64-bit numbers.

## Writing The Solution

Read the input, call `busyRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rooms-busier-than-their-neighb-run]]

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: using integer division for the average, or keeping `d * d` in a 32-bit int.

**Cross-multiply to compare with an average exactly.**
