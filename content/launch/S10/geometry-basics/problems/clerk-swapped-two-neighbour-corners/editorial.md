## Problem

**Find the neighbouring exchange, if any, that turns the written corner list into a simple polygon.**

```text
Input   Output
4       1
0 0
4 0
0 4
4 4
```

The sides `(4,0)-(0,4)` and `(4,4)-(0,0)` cross, so the list is wrong. Exchanging entries 1 and 2 already gives a simple polygon, so the answer is 1.

## Understand The Problem

- A side may not touch another side that is not its neighbour.
- Neighbouring sides may not lie over each other.
- `k = n` exchanges the last and first entries.

> **Note:** Three corners on one straight line are fine if the sides do not overlap.

## Coming Up With The Solution

### Example 1: one crossing

Suppose the only bad pair is side 7 and side 12 of a list of 20. Any repair must change side 7 or side 12. The exchange at k changes sides k−1, k and k+1, so only k = 6, 7, 8, 11, 12, 13 are worth a try.

**Why this example?** It shows that the search space drops from 20 exchanges to 6.

### Brute force

Try all n exchanges and check all pairs of sides for each. With n = 700 that is about 170 million pairs.

### Optimal

Check the written list and stop at the first pair of sides that meet wrongly. If there is none, answer 0. A side that no exchange touches stays exactly where it was, so a repairing exchange must change one of the two bad sides. Collect the up to six positions next to them, try them from the smallest, and return the first that gives a simple polygon. Each check is the usual one: orientations for both sides, and a box test when everything is on one line.

## Writing The Solution

Read the input, call `swappedPair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clerk-swapped-two-neighbour-co-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: trying only positions s and t, and forgetting the neighbours.

**A broken thing points to its own repair: only changes that touch it can help.**
