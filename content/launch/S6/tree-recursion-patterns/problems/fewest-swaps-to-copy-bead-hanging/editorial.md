## Problem

**Find the fewest swaps that turn the first hanging into the second, or -1.**

```text
Input             Output
5                 2
1 2 3 4 5
7
1 3 2 -1 -1 5 4
```

The top needs one swap to bring colour 3 to the left. The bead of colour 2 then needs one swap for its two beads. Total 2.

## Understand The Problem

- A swap moves whole strings, not single beads.
- Colours never change.
- Swapping a bead with no strings is useless.

> **Note:** Repeated colours mean you cannot know from the two children alone which side goes where.

## Coming Up With The Solution

### Example 1: equal children, different grandchildren

Two strings both start with colour 2, one ending in 3 and the other in 4. Straight and crossed look equal at the children. Only the beads below show that one choice works and the other does not.

**Why this example?** A greedy choice has nothing to go on here.

### Brute force

Try every set of beads to swap and compare. The sets double with each bead, so it only works for tiny hangings.

### Optimal

Define f(a, b) as the fewest swaps to make the part under a equal the part under b. If one is empty, both must be. Colours must agree. Then either match left with left and right with right, or swap once at a and match crossed. Take the cheaper, using a large number for impossible. A pair (a, b) is reached only from the pair of their parents, so each pair in the same depth is solved once: at most n^2.

## Writing The Solution

Read the input, call `fewestSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-swaps-to-copy-bead-hang-run]]

The time complexity is O(n^2) and the extra space is O(h), h is the height.

Common mistake: choosing by the children's colours and never trying the other matching.

**When a local look cannot decide, solve both choices.**
