## Problem

**For every bangle, find the smallest-numbered bangle whose look it can take.**

```text
Input           Output
3 2             1 1 1
2 3
2 1 1 2 2
3 1 1 2 5 1 2
3 2 1 1 3 2 4
```

Colour 1 vanishes in twos and colour 2 in threes. All three bangles shrink to 1 bead of colour 1 and 2 beads of colour 2, so all answers are 1.

## Understand The Problem

- The bangle is closed: the last run touches the first.
- Neighbouring runs may share a colour, and then they are one run.
- A bare thread is a form like any other.

> **Note:** Putting beads in never helps to tell bangles apart: each trick can be undone.

## Coming Up With The Solution

### Example 1: ends that keep vanishing

Let both bunch sizes be 2 and take the runs 1, 2, 1, 2, 1 with one bead each, by colour. The stack removes nothing. The two ends have colour 1, so 1 + 1 = 2 beads vanish. Now both ends have colour 2 and vanish too. One bead of colour 1 is left.

**Why this example?** One join of the ends is not enough.

### Brute force

Write out all beads, search for bunches again and again, and compare all pairs in all rotations. With 10^6 beads in one run this is hopeless.

### Optimal

On a straight thread the final form does not depend on the order in which bunches vanish. So a stack of (colour, count modulo k) finds it: a new run joins the top if the colours agree, and disappears if its count becomes 0. On the ring, the first and the last run also touch. Join them while their colours agree. If the joined run is not empty, stop, else go on with the next two. The shortest ring is unique up to turning. Name it by the smaller of the smallest rotations in the two directions, and use a map from name to the first bangle.

## Writing The Solution

Read the input, call `sameBangle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bangle-bead-bunch-classes-run]]

The time complexity is O(R log m), R is the number of all runs and the extra space is O(R).

Common mistake: joining the ends once only, or joining a single run with itself.

**To compare things under tricks that can be undone, bring both to one shortest form.**
