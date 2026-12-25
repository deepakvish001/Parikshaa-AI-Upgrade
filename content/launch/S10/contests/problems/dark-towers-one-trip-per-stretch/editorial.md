## Problem

**After changes, count the dark stretches inside a part of the road.**

```text
Input    Output
6 5      2
110110   2
2 1 6    1
2 2 4    1
1 3
2 1 6
2 3 3
```

Towers 1-2 and 4-5 are dark at first. Turning tower 3 dark joins them into one stretch.

## Understand The Problem

- A stretch is counted once, however long it is.
- The part can cut a stretch at both ends; the piece inside still needs a trip.
- A change flips one lamp.

> **Note:** Count the first tower of every stretch instead of the stretch.

## Coming Up With The Solution

### Example 1: a cut stretch

Lamps 0 1 1 1 0 1 and the part 3 to 6. Start marks are at towers 2 and 6. Inside (3, 6] there is only the mark at 6, and tower 3 is dark, so the answer is 2.

**Why this example?** The stretch that holds tower 3 began outside the part, and the extra lamp term catches it.

### Brute force

Walk over the part for each question. With n = 200000 and 50000 questions that is billions of steps.

### Optimal

Mark tower i with 1 when it is dark and tower i-1 is not, and keep the marks in a Fenwick tree. Every stretch inside (l, r] that starts there is counted by its mark. The only stretch not counted this way is one that holds tower l, so add the lamp of l. A change at i can alter only the marks of i and i+1.

## Writing The Solution

Read the input, call `countTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dark-towers-one-trip-per-stret-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: adding the marks of l to r and forgetting a stretch that started earlier.

**Turn a question about blocks into a sum of block starts.**
