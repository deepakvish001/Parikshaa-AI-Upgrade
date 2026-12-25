## Problem

**How do several threads ring one after another in an order that goes to the end of the line and comes back?**

```text
Input   Output
1       1:0 2:1 3:2 4:1 5:0 6:1 7:2
3 7
```

With three cabins the path is 0, 1, 2, 1, so it repeats every four turns. Turns 5, 6 and 7 are rung by cabins 0, 1 and 2.

## Understand The Problem

- There is one thread per cabin, and each thread calls `work` once.
- The log is written when `ring` ends, so it shows the real order of finishing.

> **Note:** the program starts the last cabin first, so the order of starting does not help.

## Coming Up With The Solution

### Example 1: four cabins

With four cabins the path is 0, 1, 2, 3, 2, 1 and then it repeats. Turn 1 belongs to cabin 0. All other threads wake, see that the turn is not theirs and sleep again. After turn 4 at the far end, the next ring is from cabin 2, not from cabin 0.

**Why this example?** it shows the turning point, where a plain circle goes wrong.

### Brute force

Give every cabin its own loop and hope the threads run in the right order. The scheduler promises nothing, so the order changes from run to run.

### Optimal

Keep one turn number under a mutex. A function tells which cabin owns a turn: with `p` equal to the turn minus one, taken modulo `2k - 2`, the cabin is `p` while `p` is below `k`, and `2k - 2 - p` after that. One cabin is a special case. Each thread waits until its cabin owns the turn or all turns are over, rings while it still holds the turn, adds one and calls `notify_all`, because only one particular thread can go next.

## Writing The Solution

Make one `TurnLine`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m * k) and the extra space is O(1).

Common mistake: using `notify_one`; it may wake the wrong cabin, which sleeps again, and then no one moves.

**Waiting threads that are not alike must all be woken.**
