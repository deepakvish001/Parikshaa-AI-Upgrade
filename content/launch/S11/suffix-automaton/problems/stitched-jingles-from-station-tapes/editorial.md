## Problem

**Count the different strings made by joining at most one piece from each tape, in tape order.**

```text
Input   Output
2       11
ab
bc
```

With tapes `ab` and `bc` the single pieces are `a`, `b`, `c`, `ab` and `bc`. The joins add `ac`, `bb`, `abb`, `abc`, `bbc` and `abbc`. The join of `b` and `c` gives `bc` again, so there are 11.

## Understand The Problem

- A piece is a run of consecutive letters, and tapes are used in order.
- Equal strings are one jingle.
- The empty string is left out.

> **Note:** One string can be cut in many ways, so counting the ways is wrong.

## Coming Up With The Solution

### Example 1: two short tapes

Take tapes `aa` and `a`. The pieces give `a` and `aa` from the first tape and `a` from the second. Joined, they give `aa` and `aaa`. So the jingles are `a`, `aa` and `aaa`: 3.

**Why this example?** The same string `aa` is made in two ways.

### Brute force

Keep a set of all jingles and extend it tape by tape. The number of jingles grows like a product, so the set explodes after a few tapes.

### Optimal

If a string can be cut at all, it can be cut greedily: each tape takes the longest prefix it has. So each jingle has exactly one greedy reading, and we count those. A reading is a walk in the automata. From a state of tape `i`, a letter with a transition is followed. A letter without one jumps to the root of the first later tape that has it. Let `ways` be the number of endings from a state, including stopping now. Process the tapes from last to first and keep `jump[c]`, the value after reading `c` from the nearest later tape that has `c`, with its sum. A state then costs only its own transitions. At the end the sum of `jump` is the answer.

## Writing The Solution

Read the input, call `countJingles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stitched-jingles-from-station-run]]

The time complexity is O(26 · N), N is the total length and the extra space is O(26 · N).

Common mistake: jumping to a later tape although the current one has the letter. That counts the same string again.

**To count distinct strings, give each string exactly one path and count paths.**
