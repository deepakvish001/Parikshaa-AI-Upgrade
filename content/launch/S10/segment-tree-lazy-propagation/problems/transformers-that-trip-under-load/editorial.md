## Problem

**Count the transformers that trip after each load event, with replacements in between.**

```text
Input      Output
4 5        1
5 8 3 10   1
1 1 4 4    1
1 1 2 3    0
2 3 6
1 2 4 3
1 1 4 3
```

The rooms start as 5, 8, 3, 10. After 4 units the third is negative: one trip. After 3 more on the first two, the first trips. The third is replaced with room 6. Then only the second trips, and the last event leaves rooms of 0, which is allowed.

## Understand The Problem

- Only working transformers take load.
- A replacement starts again with load 0.
- Exactly full is not a trip.

> **Note:** The count is only of the trips caused by this event.

## Coming Up With The Solution

### Example 1: three transformers

Rooms 6, 2, 9. Add 3 to all: rooms 3, -1, 6, one trip and the second leaves. Add 4 to all: rooms -1 and 2, so the first trips.

**Why this example?** It shows that the walk goes down only to the transformers that are about to trip.

### Brute force

Visit each transformer of the range for every event, about 1 billion steps.

### Optimal

Keep the minimum room in a tree with lazy subtraction. If a covered node has minimum at least x, subtract and stop. Otherwise go down; a leaf reached this way trips, counts 1 and gets a huge room. Each fitted transformer trips at most once, so there are at most n + q such walks of length log n.

## Writing The Solution

Read the input, call `tripCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:transformers-that-trip-under-l-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: replacing a leaf without first pushing the pending load above it. The old load then falls on the new transformer.

**If every item can be removed only once, walking down to each removal is cheap in total.**
