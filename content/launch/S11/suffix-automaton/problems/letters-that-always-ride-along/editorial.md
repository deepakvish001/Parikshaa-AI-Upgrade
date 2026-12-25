## Problem

**For each segment, count how many notes are the same before it and after it in every place where it appears.**

```text
Input      Output
abcxabcy   1 1
4          0 1
2 2        3 4
1 2        2 0
4 4
7 7
```

In `abcxabcy` the letter `b` is at positions 2 and 6. Before it there is always `a`, and position 1 has nothing more. After it there is always `c`, and then `x` in one place and `y` in the other. So the answer is `1 1`.

## Understand The Problem

- `L` and `R` do not depend on each other.
- One place touching the start of the song stops the left side, and one touching the end stops the right side.
- Overlapping places count.

> **Note:** The segment is given by positions, but every place with the same letters matters.

## Coming Up With The Solution

### Example 1: a repeated word with different endings

Take `tanatanu` and the segment `a`. It is at positions 2 and 6. Before it is always `t`, so `L = 1` at least, and position 1 has nothing before the `t`. After it is always `n`, then `a` in one place and `u` in the other. So the answer is `1 1`.

**Why this example?** The left side stops at the start of the string and the right side stops at a difference.

### Brute force

Find all places of each segment and grow both sides note by note. That is up to `n` places times `n` notes for every one of 50000 queries.

### Optimal

In a suffix automaton, all strings of one state end at the same positions, and the longest one is the largest left extension. Find the state of the segment by jumping from the state of prefix `r` up the link tree with binary lifting; then `L = len - (r - l + 1)`. On the right, if the state does not hold position `n` and has exactly one transition, every place continues with that letter. So `R = 1 + R` of the next state. Compute it for states from long to short.

## Writing The Solution

Read the input, call `forcedAround`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:letters-that-always-ride-along-run]]

The time complexity is O(26 · n + (n + q) log n) and the extra space is O(n log n).

Common mistake: following the single transition of a state that also ends at the end of the song. That place has no next note.

**A state knows its whole left context, and single transitions give the right one.**
