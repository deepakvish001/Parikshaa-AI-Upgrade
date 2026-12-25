## Problem

**For every place of the compressor, find the largest `a_i + b_i · d` over all drills.**

```text
Input       Output
5           11 9 16 11 9
1 1 2 2
6 2 9 4 1
1 3 0 2 5
```

From cave 1 the drill of cave 5 is two tunnels away and needs 11. From cave 5 its own drill needs only 1, and the drill of cave 3 decides with 9.

## Understand The Problem

- The drill with the largest need and the one with the leakiest hose are not enough: any drill can decide somewhere.
- A drill can decide for its own cave, with `d = 0`.

> **Note:** Answers pass 4 billion, so 32 bits are not enough.

## Coming Up With The Solution

### Example 1: a star with three outer caves

The centre is 1, the outer caves are 2, 3 and 4. The groups are {2, 4} and {3}. The drill in cave 2 has need 1 and loss 5, so its line at the centre is 6 + 5x. Cave 3 asks it with x = 1 and gets 11. Cave 2 must not ask it: it would hear 11 for its own drill, which needs 1. Caves 2 and 4 meet later, in the part {1, 2, 4}.

**Why this example?** It shows the trap of asking all lines at the centre.

### Brute force

Search from every cave: 40000 times 40000 steps.

### Optimal

Take a centre cave and put its branches into two groups, always the next branch into the smaller group. Each group then has at most about three quarters of the tunnels. A drill at distance e from the centre is the line `(a + b · e) + b · x`. Keep the lines sorted by `b` from the start, so the upper border takes linear time. Ask it for x = 1, 2, 3 and so on with one pointer. Then go on with each group, and the centre belongs to both. There are O(log n) levels.

## Writing The Solution

Read the input, call `pressureNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-compressor-for-every-hose-run]]

The time complexity is O(n · log n) and the extra space is O(n).

Common mistake: letting a cave ask lines of its own side; for a minimum this is harmless, here it is not.

**When too large values hurt, split into exactly two sides.**
