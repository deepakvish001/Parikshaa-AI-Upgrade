## Problem

**Change at most one height so that the total upward climb is as small as possible.**

```text
Input        Output
5            4
3 5 12 4 6
```

The steps climb 2, 7, 0 and 2, for a total of 11. Marker 3 sits between heights 5 and 4. Setting it to 5 removes the climb of 7, and nothing new appears.

## Understand The Problem

- Only upward steps cost anything.
- Changing marker `i` touches just the step before it and the step after it.
- The first and last markers have only one step each.

> **Note:** Changing nothing is allowed, so the saving is never negative.

## Coming Up With The Solution

### Example 1: a deep pit

Take heights 6, 6, 1, 7. The climb is 6, all of it out of the pit. The pit's neighbours are 6 and 7, so the best middle height still climbs 1. The saving is 5 and the answer is 1.

**Why this example?** The best change here is at a low marker, not at the highest one. It shows that every marker must be tried.

### Brute force

Try each marker with many heights and add up the whole trail every time. With 100000 markers this is at least 10^10 operations.

### Optimal

Add up the climb once. For a middle marker with neighbours `a` and `b`, the two steps cost at least `max(0, b - a)`, and a height between them reaches that. For an end marker, its one step can cost 0. The saving of a marker is its old cost minus this best cost. Subtract the largest saving from the total.

## Writing The Solution

Read the input, call `minClimb`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-mound-on-elephant-trail-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: trying only the highest marker or the largest step, skipping the two ends, or keeping the total in 32 bits.

**One change moves only its neighbours' terms, so price each change from those terms alone.**
