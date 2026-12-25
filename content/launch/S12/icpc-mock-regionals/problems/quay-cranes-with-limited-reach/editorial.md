## Problem

**Find the least time in which the cranes can lift every container, given their reaches and speeds.**

```text
Input   Output
2 2     8
2 3
6 2
1 3 2
1 7 4
```

With 8 minutes the crane with reach 1 to 3 has 4 lifts and the other has 2. Bay 6 is reached only by the second, which is just enough.

## Understand The Problem

- A bay is a position with a count of containers.
- A crane has an interval and a time per container.
- `-1` means some bay is in no reach.

> **Note:** More time never hurts, so the answer can be searched.

## Coming Up With The Solution

### Example 1: two cranes of the same speed

Bays at 1 and 4 with 3 containers each. Crane A reaches 1 to 4 and crane B only 1 to 2, both 2 minutes a lift. With `T = 6` each has 3 lifts. Bay 1 must take B, because B ends first, and A is left for bay 4.

**Why this example?** If bay 1 took A, bay 4 would be stuck.

### Brute force

For a time `T`, test every set of bays: its containers must not exceed what the cranes reaching it can lift. Searching `T` this way is still exponential in `n`.

### Optimal

Fix `T`. Crane `j` can do `T / s` lifts, rounded down. Sort bays by position and cranes by left end. At each bay add the cranes that have started to a min-heap keyed by right end. Throw away those already ended. Take lifts from the top until the bay is done; if the heap is empty, `T` fails. Using the crane that ends first is safe, because every later bay it could serve can also be served by one that ends later. Then binary search `T`.

## Writing The Solution

Read the input, call `fastestUnload`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:quay-cranes-with-limited-reach-run]]

The time complexity is O((n + m) · log m · log A), A the largest answer and the extra space is O(n + m).

Common mistake: choosing the fastest crane first. Speed is already inside the number of lifts, only the end of the reach matters.

**Once time is fixed, speeds turn into capacities.**
