## Problem

**Find a small triangle with a red, a green and a blue bead, and look at no more than `3n + 10` beads.**

```text
Input   Output
5       3 2 1
RRGRG
RGGRG
RRGGB
BRBGG
BBBBB
```

Triangle `1` of the square with top left bead `(3, 2)` has the beads `(3, 2)` red, `(3, 3)` green and `(4, 3)` blue.

## Understand The Problem

- The answer names the small square by its top left bead, and then triangle `1` or `2`.
- The rim rules cost no questions: you know them before you start.
- Any triangle with three colours is accepted.

> **Note:** Remember the beads you have seen. Asking for the same bead again would count again.

## Coming Up With The Solution

### Example 1: counting doors

A triangle with red, red, green has two red-green threads. One with red, green, blue has one. One with red, blue, blue has none. Only the three-coloured one is odd.

**Why this example?** This small table is the whole reason why the method works.

### Brute force

Look at the whole board and test all triples of a red, a green and a blue bead. For 600 rows that is about 10^15 triples, and it breaks the question limit too.

### Optimal

Call a red-green thread a door. Add up the doors of all triangles in a region: inner doors count twice, rim doors once. So a region with an odd number of doors on its rim holds a three-coloured triangle. The whole board is such a region: only the first row has doors, and from red to green the colour changes an odd number of times. Cut the region across its longer side and look at the cut. The doors of the cut count for both parts, so exactly one part has an odd rim. The cuts cost `n`, then twice `n/2`, twice `n/4`, and so on: about `3n`.

## Writing The Solution

Read the input, call `findTriangle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bead-board-three-colour-triang-run]]

The time complexity is O(n) questions and the extra space is O(n²).

Common mistake: always cutting between columns. Then each cut costs `n` questions, and there are about 9 of them.

**An odd count on the rim must have its reason inside.**
