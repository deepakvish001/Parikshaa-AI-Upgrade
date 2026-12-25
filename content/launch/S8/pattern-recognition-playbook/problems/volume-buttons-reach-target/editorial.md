## Problem

**Find the fewest presses that take the speaker from level `s` to level `t` without touching a broken level.**

```text
Input          Output
10 2 7 4 3 1   5
6
```

In sample 1 level 6 is broken, so Up from level 2 is not allowed. The search tries all other presses level by level and first meets 7 after 5 presses: 0, 4, 8, 10, 7.

## Understand The Problem

- Up and Down stop at the two ends instead of failing.
- Half rounds down.
- A broken level can never be landed on.

> **Note:** Each press costs one, whichever button it is. This is why the first time we see a level is the shortest.

## Coming Up With The Solution

### Example 1: a small speaker with one broken level

Take `M = 8`, `s = 1`, `t = 6`, `a = 3`, `b = 1` and level 7 broken. One press reaches 4 and 0. Two presses reach 3 and 2. Three presses reach 6, from 3 by Up. The answer is 3.

**Why this example?** The first idea, going up all the time, meets the broken level 7, so the search has to find another path.

### Brute force

Keep the set of levels reachable within 1, 2, 3 presses and rebuild it each time. If the path is 100000 presses long, this does about 5 billion checks.

### Optimal

The levels are the places and the buttons are the roads. Start at `s` with 0 presses. Take levels from a queue in the order they were found. For each of the three buttons, if the new level is not broken and not yet reached, give it one more press and add it to the queue. Each level enters once, so the work is linear in `M`.

## Writing The Solution

Read the input, call `fewestPresses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:volume-buttons-reach-target-run]]

The time complexity is O(M) and the extra space is O(M).

Common mistake: pressing the button that looks closest to `t`. A step away from the target is often part of the shortest way.

**Fewest moves with equal cost means breadth-first search, even when there is no graph in sight.**
