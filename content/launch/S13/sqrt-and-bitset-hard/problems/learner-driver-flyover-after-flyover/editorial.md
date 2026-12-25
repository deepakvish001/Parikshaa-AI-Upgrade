## Problem

**Add up the shortest allowed trips of all ordered pairs, and count the pairs with none.**

```text
Input   Output
4       10 4
.F..
F.F.
.F.G
..G.
```

Junction 1 leaves only by a flyover to 2, and 2 has no ground road, so 1 reaches just one junction. The other starts give 4, 2 and 3.

## Understand The Problem

- Roads are one-way; `road[i][j]` says nothing about `road[j][i]`.
- A trip may visit a junction again. Sometimes it must.
- Only flyover after flyover is forbidden. Ground after ground is fine.

> **Note:** A trip can be longer than `n - 1` roads, since the state is more than the junction.

## Coming Up With The Solution

### Example 1: going back to rest

Take flyovers 1 to 2 and 2 to 4, and ground roads 2 to 3 and 3 to 2. The learner flies to 2 and may not fly on. So he drives to 3, comes back to 2 by ground, and now flies to 4. The trip has 4 roads, and junction 2 is on it twice.

**Why this example?** A search that visits junction 2 only once would say that 4 cannot be reached.

### Brute force

For each start and both states, try all next junctions. That is 800 · 1600 · 800, about a billion looks.

### Optimal

Each junction has two states: free, or just flown. Free can do all that just flown can, so drop a just flown state if free was seen before or in the same level. Keep the two kinds of roads of each junction as bit rows. For a level, OR the rows of its states, then clear the seen bits. The new junctions fall out at once, 64 at a time. Each state is opened once for a start, so the cost is `n^3 / 64`.

## Writing The Solution

Read the input, call `learnerTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:learner-driver-flyover-after-f-run]]

The time complexity is O(n^3 / 64 + n^2) and the extra space is O(n^2 / 64).

Common mistake: one "seen" mark for both states.

**OR the rows of a level, clear what is seen, and only new vertices remain.**
