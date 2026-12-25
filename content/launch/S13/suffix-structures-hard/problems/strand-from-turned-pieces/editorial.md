## Problem

**Count the parts of `t` whose smallest number of pieces is exactly `k`.**

```text
Input    Output
3 6 2    5
abc
cbacab
```

With pieces of `abc`, straight or turned, the parts `cbac`, `bac`, `ac`, `ca` and `cab` need two pieces. That makes 5.

## Understand The Problem

- A part is a pair `(l, r)`, so equal parts at different places count separately.
- One part may mix straight and turned pieces.
- A bead that `s` does not have can never be covered.

> **Note:** The count can reach `m * (m + 1) / 2`, so it needs 64 bits.

## Coming Up With The Solution

### Example 1: a straight piece followed by a turned one

Let `s` be `abcd` and `t` be `abcddcba`. From position 0 one piece reaches 4 with `abcd`. From 4 a turned piece reaches 8 with `dcba`. So the parts from position 0 with cost 1 end at 1 to 4, and those with cost 2 end at 5 to 8.

**Why this example?** Straight pieces alone would need five pieces for the whole strand.

### Brute force

Run a table for every part and search for each last piece in `s`. With 5 billion parts this is hopeless.

### Optimal

If a stretch is a piece, every shorter stretch inside it is a piece too. So taking the longest piece is always best. Let `far[x]` be the end of the longest piece from `x`. Walk `t` from right to left in the automaton of `s` for turned pieces, and in that of the reversed `s` for straight ones. From `l`, exactly `k` pieces are needed between `far` applied `k - 1` times and `far` applied `k` times. Apply the jumps by squaring.

## Writing The Solution

Read the input, call `exactPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:strand-from-turned-pieces-run]]

The time complexity is O(n + m log k) and the extra space is O(n + m).

Common mistake: taking the length of the automaton state as the match. The state may stand for longer patterns than the one just read.

**Greedy turns "fewest pieces" into jumps, and jumps can be squared.**
