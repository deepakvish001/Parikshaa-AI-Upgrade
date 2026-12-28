## Problem

**Repair the step that takes a found tune out of the table, so that the next tunes come out right.**

```text
Input   Output
1       3.000000000 1.000000000 0.707106781 0.707106781
2 2     1.000000000 0.000000000 0.707106781 -0.707106781
2 1
1 2
```

The first layer is 3 times 0.5, so 1.5 in each place. The table minus that has only the tune (1, -1) in it.

## Understand The Problem

- The order goes by size, so -4 comes before 2.
- `left` falls by the square of the number each time and never grows.
- The table of the caller must stay as it was.

> **Note:** A small mistake in one layer goes into every later tune, so real programs check that the tunes stay at right angles.

## Coming Up With The Solution

### Example 1: a table with 5 and 2 on the diagonal

The first tune is (1, 0) with the number 5. The right layer has 5 in the corner and leaves 0 and 2, so the next number is 2. The broken program subtracts 1 and leaves 4 and 2: it finds the first tune again.

**Why this example?** Here the length is 1 already, so only the missing number shows.

### Brute force

Keep the table whole, and in each round remove the shadows on all tunes found before. It is right, but every round costs more as tunes are added.

### Optimal

A symmetric table is the sum of its numbers times the unit tune times itself turned over. Subtract just that layer from a copy. For the found tune the table now gives 0; the other tunes are at right angles to it, so nothing changes for them.

## Writing The Solution

Read the input, call `strongest_tunes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k n^2) for each round and the extra space is O(n^2).

Common mistake: Repairing only what one test shows. With the number 1 the missing factor hides, and with a tune along one microphone the length hides.

**A layer is number times unit arrow times unit arrow, and all three belong in it.**
