## Problem

**Find the first hour, a multiple of `k`, at which you can stand on island n.**

```text
Input   Output
3 2 3   6
1 2
2 3
```

In the line 1, 2, 3 you can reach island 3 only after an even number of rides. The gate opens at 0, 3, 6, so hour 6 is the first that works.

## Understand The Problem

- You ride every single hour, so the hour equals the number of rides.
- Visiting island n at a wrong hour does not finish the trip, and it is not a problem either.
- `-1` means no walk of the right length exists.

> **Note:** Waiting is not allowed. Extra hours must be spent going back and forth or round a cycle.

## Coming Up With The Solution

### Example 1: a triangle of islands

Take a triangle of islands 1, 2, 3 with the temple on 3 and `k = 4`. You are on 3 after 1 ride, then after 2 by going 1, 2, 3. Hour 4 is also possible: 1, 2, 1, 2, 3. So the answer is 4.

**Why this example?** It shows that going back and forth adds two hours, and a cycle can change odd into even.

### Brute force

Keep the set of islands possible after each hour, up to `n · k` hours. A long line makes the set and the number of hours huge, about 10 billion steps.

### Optimal

Two visits to an island with the same remainder of the hour have the same future, so only the first one matters. Make a state `island · k + remainder`. A ride moves to a neighbour and adds 1 to the remainder. Run a breadth-first search from island 1 with remainder 0. Read the value for island n with remainder 0.

## Writing The Solution

Read the input, call `earliestHour`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:temple-gate-opens-every-kth-ho-run]]

The time complexity is O(k · (n + m)) and the extra space is O(n · k + m).

Common mistake: rounding the shortest distance up to a multiple of `k`. That assumes you can wait on an island.

**When time matters only modulo k, put the remainder into the state.**
