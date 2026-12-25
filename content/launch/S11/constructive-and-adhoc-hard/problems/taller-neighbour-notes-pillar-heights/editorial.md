## Problem

**Rebuild a permutation from the larger neighbour of every position.**

```text
Input       Output
1           1 5 2 4 3
5
5 2 5 3 4
```

In 1 5 2 4 3 the two notes 5 are around the pillar of height 5. Heights 2, 3 and 4 also stand beside their notes, and 1 is in no note.

## Understand The Problem

- A pillar is never larger than any note next to it.
- A height that is noted must really stand beside each note that shows it.
- One pillar is beside at most two notes, and they are two places apart.

> **Note:** Each entry skips its own pillar, so odd and even places talk only to each other.

## Coming Up With The Solution

### Example 1: four pillars

Take the notes 4, 3, 4, 2. Caps: pillar 1 sees note 2, so 3. Pillar 2 sees notes 1 and 3, so 4. Pillar 3 sees notes 2 and 4, so 2. Pillar 4 sees note 3, so 4. Height 4 is noted at 1 and 3, so it sits at pillar 2. Height 3 needs a pillar with cap 3 beside note 2: pillar 1. Height 2 is noted at 4, and pillar 3 has cap 2. Height 1 goes to pillar 4. The row is 3 4 2 1.

**Why this example?** One height is noted twice, so it has only one possible place.

### Brute force

Try all orders of the heights and check the notes. This is factorial.

### Optimal

Let `cap_i` be the smallest note next to pillar `i`. A height `v` seen in the notes must be on a neighbour of every such note, so there are at most two such notes, two places apart. It also needs `cap_i = v`, because a smaller cap forbids it and a larger cap means no neighbour note equals v. Every pillar has one cap, so two noted heights never want the same pillar, and if two pillars suit one height they have the same cap, so either will do. The other heights must only stay under the caps: go through free pillars from the smallest cap and give the smallest unused height. If one does not fit, no order can work.

## Writing The Solution

Read the input, call `restoreHeights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:taller-neighbour-notes-pillar-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: placing a noted height next to its note without checking the other note beside that pillar.

**First place what is forced, then fill the rest under upper limits.**
