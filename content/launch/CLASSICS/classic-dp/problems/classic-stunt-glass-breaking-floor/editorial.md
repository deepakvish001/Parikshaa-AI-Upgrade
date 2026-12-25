## Problem

**Find the fewest drops that always reveal the breaking floor with k panes and n floors.**

```text
Input   Output
2 10    4
```

With 2 panes, 3 drops handle at most 6 floors and 4 drops handle 10, so 4 drops are needed for 10 floors.

## Understand The Problem

- The answer is for the worst case, with the best choice of floors.
- The breaking floor can be 0, when even floor 1 breaks a pane.

> **Note:** A broken pane cannot be used again, so with one pane you cannot skip floors.

## Coming Up With The Solution

### Example 1: two panes and a few drops

Take 2 panes and 2 drops. Drop from floor 2. If it breaks, the other pane tries floor 1. If it survives, one drop is left and it tries floor 3. So 2 drops cover 3 floors.

**Why this example?** It shows how one drop joins two smaller problems, one below and one above.

### Brute force

For every number of floors, try each floor for the first drop and keep the best worst case. This needs a number of steps like the square of the floors, far too much for millions.

### Optimal

Ask how many floors m drops and e panes can cover. A drop covers the floor itself, plus what `e-1` panes cover below if it breaks, plus what `e` panes cover above if it survives, each with `m-1` drops. So grow m by one and update reach[e] from the largest e down. Stop when reach[k] is at least n. With one pane return n directly. An interviewer may next ask to use binomial sums and binary search.

## Writing The Solution

Read the input, call `fewestDrops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-stunt-glass-breaking-f-run]]

The time complexity is O(k · m), m is the answer and the extra space is O(k).

Common mistake: Halving the floors like a binary search even with few panes. Another slip is updating reach from small e to large, which mixes old and new values.

**When the direct question is slow, ask how much a given number of moves can cover.**
