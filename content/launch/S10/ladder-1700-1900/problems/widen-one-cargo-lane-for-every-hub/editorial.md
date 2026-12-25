## Problem

**For every hub find the largest amount of cargo it receives when one lane may lose its limit.**

```text
Input     Output
4         12 15 15 15
1 5 7 2
1 2 3
2 3 4
2 4 20
```

For hub 1 the lane 1–2 carries only 3 of the 11 crates behind it, and widening it gives 1 + 11 = 12.

## Understand The Problem

- A lane passes `min(waiting, c)` crates towards the hub.
- Widening a deep lane helps only as far as the lanes above it have spare room.
- Each hub chooses its own lane, so there are `n` separate answers.

> **Note:** If a lane is already full, nothing deeper can help through it. Only widening that lane helps.

## Coming Up With The Solution

### Example 1: a chain of three

Crates 1, 2, 10 with lanes 1–2 of width 9 and 2–3 of width 4, hub 1. Airport 3 sends 4 and keeps 6. Airport 2 sends 6, so the hub has 7. Widening 2–3 gives airport 2 12 crates, but only 9 pass, so the hub gets 10. Widening 1–2 changes nothing.

**Why this example?** The deeper widening wins, and the lane above cuts part of its gain.

### Brute force

For each hub and each widened lane, walk the tree. It costs `n³`.

### Optimal

Root the tree at airport 1. For a lane, let `w` be the crates waiting behind it and `b` the best extra that a widening farther behind can add to `w`. Through this lane the gain is `w − c` if `w > c` (widen this lane, since deeper gains are blocked), else `min(b, c − w)`. A bottom-up pass gives `w` and `b` for children. Then move the root down: the parent side of child `v` has `w` equal to the parent's total minus what `v` sent, and `b` is the parent's best branch other than `v`, so keep the best two. The answer of a hub is its total plus its best gain.

## Writing The Solution

Read the input, call `bestArrivals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:widen-one-cargo-lane-for-every-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: passing a deeper gain up without cutting it to the spare room.

**In rerooting with a maximum, keep the best two children so that one can be left out.**
