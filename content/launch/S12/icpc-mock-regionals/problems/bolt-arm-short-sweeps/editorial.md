## Problem

**Cover the plates exactly with the fewest stretches of length at most `L`.**

```text
Input     Output
4 2       3
1 2 2 1
```

Plate 2 needs one more bolt than plate 1, so a second sweep starts there. The first sweep must end after two plates, so a third starts at plate 3.

## Understand The Problem

- A sweep is a segment of length at most `L`.
- Every plate must be covered exactly `a_i` times.
- A plate with 0 bolts blocks every sweep.

> **Note:** Without the length limit the answer is the sum of the rises. The limit makes long flat parts cost more.

## Coming Up With The Solution

### Example 1: stopping the right sweep

Take `L = 3` and needs 1 2 1 1. A sweep A starts at plate 1 and B at plate 2. Plate 3 needs one, so one must end. If A ends, B still covers plate 4: 2 sweeps. If B ends, A runs out of length and plate 4 needs a new one: 3 sweeps.

**Why this example?** Both choices look equal at plate 3, but only one is right.

### Brute force

Try every way to choose which open sweeps go on. The number of states grows very fast.

### Optimal

Walk from left to right. Keep the open sweeps in a queue, oldest first, grouped by start plate. First remove the groups that already have length `L`. If more sweeps are open than the plate needs, end them from the front of the queue: they have the least length left, so a younger sweep is always at least as useful. If fewer are open, add a new group with the difference and add it to the answer. Each group enters and leaves once.

## Writing The Solution

Read the input, call `fewestSweeps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bolt-arm-short-sweeps-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: ending the newest sweeps, as with a stack. It passes simple tests and wastes length.

**When you must give something up, give up what expires first.**
