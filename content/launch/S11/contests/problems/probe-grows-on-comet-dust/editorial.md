## Problem

**For each range, a starting total absorbs every value not larger than itself, growing as it goes; report the final total and count.**

```text
Input        Output
5 3          8 3
3 9 1 2 20   7 3
1 4 2        8 0
1 5 1
2 2 8
```

In mission 1 the probe of mass 2 catches 1, 2 and 3 and reaches 8, while 9 is heavier than 8. Mission 2 reaches 7 with three pieces, and mission 3 catches nothing.

## Understand The Problem

- A catch only makes the probe heavier, so it never closes another catch.
- The order in the line does not matter, only the masses in the range.
- Masses of the probe pass 32 bits.

> **Note:** Catching in increasing order gets everything that can be caught.

## Coming Up With The Solution

### Example 1: Whole blocks

The range holds 1, 1, 6 and 50, and the probe has mass 2. The block of values up to 1 fits whole, giving mass 4. The value 6 is too heavy for 4, so the walk stops. Had the mass been 6, the values 1, 1 and 6 would give 14, and 50 would still be too heavy.

**Why this example?** It shows when a block is taken whole and when the walk ends.

### Brute force

Sorting each range costs about 30000 · 15 steps per mission, nearly 10^10 in all.

### Optimal

Sort the distinct masses and build one version of a count-and-sum tree per prefix; the difference of two versions describes a range. Walk from the light side: if the smallest mass of a node is above the probe, return; if the largest is not above it, add the whole node; otherwise split. Two half-taken nodes of the same level that follow each other at least double the mass, so the walk is O(log n · log V).

## Writing The Solution

Read the input, call `probeRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:probe-grows-on-comet-dust-run]]

The time complexity is O((n + q · log V) log n) and the extra space is O(n log n).

Common mistake: Taking only pieces lighter than the starting mass, or using int for the mass.

**When the total grows with what it takes, a walk in value order finishes fast.**
