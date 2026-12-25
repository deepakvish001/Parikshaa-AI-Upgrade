## Problem

**Carry out turns, mirrors, swaps and looks on a round belt, and print every look and the final belt.**

```text
Input            Output
5 4              40
10 20 30 40 50   30
1 2              30 20 10 50 40
4 1
2
4 1
```

The turn by 2 makes slot 1 show 40. The mirror then puts 30 in slot 1.

## Understand The Problem

- A turn moves every part, but it keeps the circle order.
- A mirror keeps the neighbours too; only the reading direction flips.
- Only a swap really changes the order of the parts.

> **Note:** A turn of up to a billion is the same as a turn of `k mod n`.

## Coming Up With The Solution

### Example 1: a turn after a mirror

Take labels 1 2 3 4. Mirror: the slots read 4 3 2 1, so we keep start 3 and step -1. Now turn by 1: the slots must read 1 4 3 2. The new start is 3 - (-1)·1 = 4, which is 0 mod 4. Reading from index 0 backwards gives 1 4 3 2.

**Why this example?** After a mirror the sign of the turn flips, and that is where most mistakes are.

### Brute force

Move all the parts for every turn and mirror. With 50000 slots and 50000 commands that is 2.5 billion moves.

### Optimal

Leave the array where it is. Keep `start`, the index of slot 1, and `step`, which is 1 or -1. Slot `s`, counted from 0, is at `(start + step·s) mod n`. A turn by `k` sets `start` to the index of slot `-k`. A mirror sets `start` to the index of slot `n-1` and then flips `step`. Swaps and looks use the same formula. At the end read slots 0 to n-1 once.

## Writing The Solution

Read the input, call `runBelt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:workshop-ring-belt-looks-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: subtracting `k` from `start` without multiplying by `step`, which works only until the first mirror.

**When a whole array moves together, move the way you read it, not the array.**
