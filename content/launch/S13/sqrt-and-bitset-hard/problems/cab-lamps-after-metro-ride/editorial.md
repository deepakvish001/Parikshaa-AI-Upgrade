## Problem

**On a tree whose stations have types that change, count for each ride the types that come an odd number of times.**

```text
Input       Output
5 4         2
1 2 2 3 4   4
1 1 2 2     3
2 4 3
1 3 5
2 4 3
2 4 5
```

The ride 4, 2, 1, 3 meets type 2 twice, so its lamp is off again and lamps 1 and 3 stay on.

## Understand The Problem

- A lamp shows only odd or even, so two equal stations cancel.
- Types go up to `n`, so a row of lamps has up to 34000 bits.
- Station numbers say nothing about the depth.

> **Note:** Only the parity of each type matters. That makes XOR the right tool.

## Coming Up With The Solution

### Example 1: two climbs that share a part

Take the line 1, 2, 3 with 4 also under 2, and types 5, 6, 7, 8. From station 1, the row of 3 is 5, 6, 7 and the row of 4 is 5, 6, 8. XOR gives 7, 8. The ride 3, 2, 4 has types 7, 6, 8, so put in the type 6 of the meeting station.

**Why this example?** The shared part cancels, but the meeting station cancels too and must come back.

### Brute force

Climbing every ride costs up to 34000 steps, about 1.1 billion lamp switches in all.

### Optimal

Go up from the leaves and mark a station when it is 200 steps above the last mark. There are at most `n / 200` marks, and each has the lamp row of its ride from station 1. A ride takes two rows, XORs them, climbs at most 200 steps at each end, and puts the meeting station back. A change flips two bits in the rows of the marks below it.

## Writing The Solution

Read the input, call `lampsLit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cab-lamps-after-metro-ride-run]]

The time complexity is O((n + q) · (n / 64 + √n)) and the extra space is O(n + (n / √n) · n / 64).

Common mistake: keeping a row for every station. That is 145 MB, and one change may touch all of them.

**Few rows for the long part, a short walk for the rest.**
