## Problem

**For each walk, count how often a needle that only goes up is turned.**

```text
Input       Output
5 5         3
1 1 2 2     1
4 2 6 3 1   2
2 4 3 0     1
2 3 4 5
1 1 7
2 4 3 2
2 4 3 3
```

The fourth walk starts with the gauge at 3. Level 3 in cave 4 is equal, so the first turn is at level 7 in cave 1, and nothing later is higher.

## Understand The Problem

- The walk has a direction; the way back can give another count.
- `h` is a starting value and not a turn.
- Only strictly larger levels count.

> **Note:** Two halves cannot simply be added: the first half decides what is new in the second.

## Coming Up With The Solution

### Example 1: a line of four caves

The levels are 3, 5, 4, 6. The halves are 3, 5 and 4, 6. The number stored for the second half is counted from 5: only 6, so 1. With h = 4 the first half gives 1 turn (5), plus the stored 1: together 2. With h = 5 the first half is skipped, and the second half gives 1.

**Why this example?** It shows both cases: the first half passes the needle, or it does not.

### Brute force

Walk each route cave by cave. With 60000 caves in a line and 30000 lines this is 1800 million steps.

### Optimal

Keep in each block its maximum. If the first half has a level above `h`, the needle leaves it at the maximum of this half, for every `h`. So the turns in the second half are fixed: store them. Then only the first half is left to count. If it has no such level, only the second half is left. So one block costs O(log n), and a change repairs O(log n) blocks. For the tree, use heavy chains and store the number for both directions. Climb from `u`, then go down to `v`, and carry the needle.

## Writing The Solution

Read the input, call `gaugeTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gauge-that-only-turns-up-run]]

The time complexity is O(n · log n + q · log² n) for a line, at most O(q · log³ n) in general and the extra space is O(n).

Common mistake: jumping from turn to turn. When levels rise along a line, one walk has thousands of turns.

**A half that is passed resets the state, so what comes after it can be stored.**
