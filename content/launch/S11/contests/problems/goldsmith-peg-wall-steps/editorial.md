## Problem

**Move pegs so each step lies between `lo` and `hi`, at the lowest cost.**

```text
Input       Output
4 1 2 3 1   6
5 2 6 5
```

Heights 1, 2, 4 and 5 have steps 1, 2 and 1. Only downward moves are needed, 4 and 2 millimetres, costing 6.

## Understand The Problem

- The first peg may end anywhere.
- Upward and downward moves have different prices.
- Heights may be negative and the cost needs 64 bits.

> **Note:** Fixing pegs from left to right is wrong, because a later peg can make it cheaper to move an earlier one.

## Coming Up With The Solution

### Example 1: two pegs that must be level

Take heights 0 and 4, step exactly 0, `up` = 1, `down` = 3. After peg 1 the cost curve is a V at 0. Peg 2 adds a V at 4. Moving the first peg up to 4 costs 4, moving the second down costs 12, so the lowest point is 4.

**Why this example?** The cheaper direction decides where the pair meets.

### Brute force

Keep the best cost for every height of the current peg. With heights in millions and 100000 pegs this is impossible.

### Optimal

Let `f(h)` be the best cost when the current peg is at `h`. It is convex. Allowing a step from `lo` to `hi` keeps its lowest value and slides the falling part right by `lo` and the rising part by `hi`. So store slope change points in two heaps, each with one shared shift. Adding the next peg adds a V with slopes `-down` and `up`. Where a point lies on the wrong side of the new height, move that much weight to the other heap and add weight times distance to the answer. Weights keep each peg to a few heap entries.

## Writing The Solution

Read the input, call `cheapestFix`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:goldsmith-peg-wall-steps-run]]

The time complexity is O(n · w · log n), w is the larger of up and down and the extra space is O(n).

Common mistake: shifting both sides by the same amount, or forgetting that the loop must go on until all of the new weight is placed.

**A convex cost with a window step is two heaps and two shifts.**
