## Problem

**Repair a loop that lets benches pick carts and then moves the carts, so that the spread can only fall.**

```text
Input     Output
1         0 0 1 1
4 2 1 2   0.500000
0         6.500000
1         5.166667 0.250000
6
7
0
1
```

Bench 1 first goes with cart 1, which moves to 4.666667; after that cart 0 is nearer, so round 2 gives the groups {0, 1} and {6, 7}.

## Understand The Problem

- The picks printed are those of the last round, made before the last move.
- A cart nobody picked keeps its place.
- The spread is measured after the move, with the picks of the same round.

> **Note:** Both steps can only lower the spread: picking the nearest cart lowers each bench's own part, and the mean is the best place for a fixed group. A rise is therefore a proof of a fault.

## Coming Up With The Solution

### Example 1: three benches

Benches 0, 3, 4 and carts at 0 and 4. Bench 0 picks cart 0; benches 3 and 4 pick cart 1, which moves to 3.5. The spread is (0 + 0.25 + 0.25)/3 = 0.166667. An array of whole numbers would store 3, and the spread would be 0.333333.

**Why this example?** One round is enough to see the lost decimals.

### Brute force

Do the three steps with plain loops. It is right, but 20,000 benches, 10 carts and 20 rounds are 4 million distances, slow in plain Python.

### Optimal

Two faults hide here. The move used the picks of the round before (all zeros in round 1), so carts chased old groups; store the new picks first. And `start.copy()` copies the whole-number type as well, so each mean was cut when it was stored; make a float copy.

## Writing The Solution

Read the input, call `settle_carts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds * n * k * d) and the extra space is O(n * k * d).

Common mistake: Stopping after the first fault. The order alone makes the first sample look better, but the places are still whole.

**A number that must never rise is the cheapest test you can put in a loop.**
