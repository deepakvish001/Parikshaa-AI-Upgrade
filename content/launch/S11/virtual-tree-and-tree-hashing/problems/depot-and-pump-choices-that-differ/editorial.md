## Problem

**Count the ordered pairs of different junctions, treating pairs that a symmetry of the tree maps onto each other as one.**

```text
Input   Output
5       10
1 2
1 3
2 4
3 5
```

The line of five has 3 kinds of depot place, and they allow 4, 4 and 2 kinds of pump place.

## Understand The Problem

- The pair is ordered: depot first, pump second.
- A renaming must keep every track, so it is a symmetry of the whole tree.
- The answer can pass 32 bits.

> **Note:** Two depots are alike exactly when the tree rooted at one has the same shape as rooted at the other.

## Coming Up With The Solution

### Example 1: twin branches

Junction 1 has two equal branches, each a junction with two leaves, and nothing else. With the depot at 1, the pump can be a child or a grandchild: 2 places, although there are 6 other junctions. A depot at another kind of junction breaks the symmetry and leaves more places.

**Why this example?** Equal branches must be counted once, at every depth.

### Brute force

Write each of the `n²` choices as a canonical string and count the different ones. That is far too slow beyond tiny trees.

### Optimal

Count depot places first, then pump places with the depot fixed. With the depot as root, a symmetry may only swap child branches of equal shape, so `places(v) = 1 + sum of places(c)` over distinct child shapes. The pump cannot be the depot, so subtract the 1 at the root. Two depots are alike when the whole tree has the same hash from both. Hash branches bottom-up as `1 + sum of mix(child hash)`, then reroot: the branch behind a child is the whole hash minus that child's mixed hash, and its places are the root's sum, without the child if its shape occurs once. Add the sum once for every distinct whole hash.

## Writing The Solution

Read the input, call `countChoices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:depot-and-pump-choices-that-di-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding the places of all children, which counts twin branches twice.

**Symmetry counting on trees: count each distinct child shape once, and reroot to try every root.**
