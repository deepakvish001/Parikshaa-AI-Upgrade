## Problem

**Decide whether two readings of a circle of letters can be of the same circle.**

```text
Input   Output
rrgby   YES
gbyrr
```

The first note is `rrgby`. Starting from its third letter gives `gbyrr`, which is the second note.

## Understand The Problem

- A note is the circle read once, clockwise, from some student.
- Two notes of different lengths are from different circles.
- Reading the circle backwards is not allowed.

> **Note:** A circle of n letters has at most n readings.

## Coming Up With The Solution

### Example 1: a circle of four badges

Take `a = pqrs` and `b = rspq`. Written twice, `a` is `pqrspqrs`. The piece `rspq` starts at its third letter, so the answer is YES. For `b = prqs` there is no such piece.

**Why this example?** It shows where the reading that wraps around the end sits inside the doubled string.

### Brute force

Build every rotation of `a` and compare it with `b`. There are up to 200000 rotations of 200000 letters each, about 40 billion letter steps, which is too slow.

### Optimal

Every rotation of `a` is a piece of length n inside `a + a`, and every such piece is a rotation. So first check the lengths, then look for `b` inside `a + a`. A simple search can still go back again and again, so build the prefix function of `b` and walk the text once. This takes O(n) time.

## Writing The Solution

Read the input, call `sameCircle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-school-circle-two-phot-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: searching without checking the lengths first, so a short piece of the circle passes.

**A rotation is a substring of the string written twice.**
