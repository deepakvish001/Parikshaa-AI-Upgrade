## Problem

**Count the patterns for which one cut gives both labs equally many whole places, at least one each.**

```text
Input      Output
8          5
caabcaba
```

The cut `caab|caba` works for all repeated patterns: `a` has 2 and 2 whole places, and `b`, `c`, `ab`, `ca` have 1 and 1. That gives 5.

## Understand The Problem

- A broken place counts for nobody, so the two counts need not add up to all places.
- Zero on both sides is not fair.
- Each pattern may choose its own cut.

> **Note:** Places may overlap, so a good cut can break many places at once.

## Coming Up With The Solution

### Example 1: three beads of one type

Take `aaa`. The left count minus the right count for `a` is -1 after the first cut and +1 after the second. The middle bead leaves the right piece and joins the left one in one step, so 0 is skipped. `aa` has ends 2 and 3, only 1 apart, but its length is 2: the two places overlap. The answer is 0.

**Why this example?** It shows both reasons why a pattern is not fair.

### Brute force

Try every cut for every substring. With billions of substrings this never ends.

### Optimal

Move the cut to the right. The difference of the counts never falls, and one bead raises it by at most 2. It skips 0 only if this bead ends one place and starts another one. Pair the ends from outside with distances `d1 > d2 > ...`. Then a length `l` is fair exactly when `l ≤ d1` and `l` is not `d + 1` for an inner pair. One automaton state holds the ends for a whole range of lengths. So gather the ends with small-to-large in a structure with a k-th element, and find with two binary searches how many inner distances fall in the range.

## Writing The Solution

Read the input, call `fairPatterns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-cut-for-two-labs-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: always cutting next to the middle place. For `aaaa` in eight equal beads the only good cut breaks three places.

**When two counts move in opposite directions, look at the only step that can jump over the balance.**
