## Problem

**Count the runs whose readings differ by at most `D` after at most one of them is struck out.**

```text
Input       Output
5 2         12
4 5 9 4 1
```

The single 9 can be struck out of the runs that end early, so they are all safe. The final 1 is a second odd reading, and no single strike covers both.

## Understand The Problem

- A run of 1 or 2 readings is always safe.
- Striking removes one reading, not every reading of that value.
- The count can be close to 5 billion, so it needs 64 bits.

> **Note:** If a run is safe, every run inside it is safe too: keep the same strike, or none is needed.

## Coming Up With The Solution

### Example 1: a high and a low misfire

Take `D = 1` and readings 3 3 9 3 0. The run `3 3 9 3` is safe by striking 9. Adding 0 breaks it: striking 9 leaves 0 and 3, striking 0 leaves 3 and 9. So the left end moves until the run is `3 0`, the first safe one.

**Why this example?** It has an odd reading on each side, high and low, so one strike is never enough for both.

### Brute force

Check every run by sorting it. There are about 5 billion runs, so this cannot finish.

### Optimal

For each right end, the safe left ends form one block, and it only moves forward. Striking helps only if it removes the largest or the smallest reading. So the window is safe if the second largest minus the smallest is at most `D`, or the largest minus the second smallest is at most `D`. Keep a max heap and a min heap of the window, throw away old places when they reach the top, and read the top two of each. Add the window length to the answer.

## Writing The Solution

Read the input, call `safeRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mess-cold-room-one-bad-reading-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking the second largest different value. With two equal highest readings, only one of them can be struck.

**With one exception allowed, keep the two most extreme values on each side.**
