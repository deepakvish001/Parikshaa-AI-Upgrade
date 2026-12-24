## Problem

**Pick the show evenings with the largest total money while the heat never passes k.**

```text
Input     Output
4 2       17
5 4 9 3
```

With a limit of 2, the plan show, rest, show, show keeps the heat at 1, 0, 1, 2 and earns 17.

## Understand The Problem

- A show adds 1 to the heat, a rest removes 2.
- The heat cannot drop below 0.
- A show is allowed only when the heat is below `k`.

> **Note:** The past matters only through the heat, and there are at most 101 heat values.

## Coming Up With The Solution

### Example 1: a limit of 1 with three evenings

Take pay 4, 10, 5 and k = 1. A show makes the heat 1, so the next evening must be off. Either take 4 and 5 for 9, or take 10. The answer is 10.

**Why this example?** It shows that taking the first evening can block a better one.

### Brute force

Try show or rest on each evening. With 5000 evenings there are 2^5000 plans.

### Optimal

Keep `best[h]`, the most money so far with heat `h`. Each evening every level has two moves: rest to `max(0, h − 2)`, or show to `h + 1` with the money added. Build the new table from the old one. The answer is the largest entry after the last evening.

## Writing The Solution

Read the input, call `maxEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:projector-heat-and-evening-sho-run]]

The time complexity is O(n · k) and the extra space is O(k).

Common mistake: thinking one rest makes the projector fully cold. It only removes 2.

**When history shrinks to one small number, make that number the state.**
