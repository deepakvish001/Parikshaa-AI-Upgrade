## Problem

**Find the fewest costumes per hook that dress every actor.**

```text
Input   Output
2 3     2
1 1
1 1
2 1
```

Hook 1 alone serves two actors, so it needs 2 costumes. Hook 2 serves the third actor.

## Understand The Problem

- A stretch goes forward and may pass from hook n to hook 1.
- Every hook gets the same number c.
- The rack can have 10^9 hooks, so only hooks near the actors matter.

> **Note:** A circle has no first hook, so a plain left to right greedy has nowhere to start.

## Coming Up With The Solution

### Example 1: four actors on four hooks

Stretches (4,1), (4,1), (2,3), (2,3) with c = 1. Lay out twice: hooks 4 and 5 serve the first two, hooks 2 and 3 the next two, and the second round repeats the pattern. All 8 are served, so c = 1.

**Why this example?** The wrapping actors need the first hook, which is the same as hook 5.

### Brute force

Try each c and match actors with single costumes. It is far too slow for 30000 actors.

### Optimal

Larger c only helps, so binary search it, starting at ceil(k / n) because the rack must hold k costumes. Unroll the rack to 2n hooks and copy every actor into both rounds. Sweep the hooks and give c costumes to the waiting actors with the earliest end; jump over empty hooks. If all 2k copies are served, every short stretch of the circle holds no more actors than its costumes, and with k ≤ c·n longer stretches are fine too. That is Hall's condition, so c works. If c works, repeating its solution round after round serves all copies.

## Writing The Solution

Read the input, call `fewestPerHook`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-rack-fewest-per-hook-run]]

The time complexity is O(k log² k) and the extra space is O(k).

Common mistake: unrolling only once, which hands out the first hooks twice, or forgetting that c · n must reach k.

**For a circle, unroll it twice and check all copies.**
