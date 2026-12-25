## Problem

**Which class passes a stamp round k threads, skipping those without ink and turning the direction every r stamps?**

```text
Input   Output
2 0     1 2 1 2 2
2 3
```

With two helpers and `r = 0` the turn goes 1, 2, 1, 2. Helper 1 is then out of ink, so the last turn stays with helper 2.

## Understand The Problem

- A helper with no ink gets `false` and its thread ends.
- Stamps are numbered over all helpers together, so `r` counts them all.
- The turn must only ever go to a helper who still has ink.

> **Note:** all `k` threads sleep on the same monitor, so one wake-up is not enough.

## Coming Up With The Solution

### Example 1: a turn round

Take three helpers with two stamps each and `r = 2`. Helper 1 stamps, then helper 2. Two stamps are made, so the direction turns: helper 1 is next. Then the turn goes downwards to helper 3. Four stamps are made, the direction turns up again and helper 2 follows helper 3 by way of helper 1, who has no ink.

**Why this example?** it shows the change of direction together with the skipping of an empty seat.

### Brute force

A single loop with a position variable gives the same list. With threads the position becomes the shared `turn`, and each thread must wait for its own number.

### Optimal

Make `stamp` `synchronized`. Return `false` if the ink is gone. Otherwise wait in a `while` loop until `turn` equals `id`. Stamp, lower the ink, count the stamp and turn the direction when the count is a multiple of `r`. Walk at most `k` steps with `Math.floorMod` to the next seat with ink, then call `notifyAll()`. The walk costs at most `k` steps a stamp.

## Writing The Solution

Make one `StampRing`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S * k) and the extra space is O(k).

Common mistake: calling `notify()`. It wakes any one waiter; if that one is not next, it sleeps again and the right helper never wakes.

**When waiters want different things, wake them all and let each one check.**
