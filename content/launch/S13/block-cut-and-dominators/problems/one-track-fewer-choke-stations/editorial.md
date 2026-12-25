## Problem

**Add at most one track so that the total load of choke stations is as small as possible.**

```text
Input         Output
6 6           0
5 4 7 6 3 8
1 2
2 3
3 1
3 4
4 5
5 6
```

The ring 1, 2, 3 and the line 3, 4, 5, 6 meet at station 3. Closing 3, 4 or 5 cuts the metro. A track from 1 to 6 closes one big ring through all three, so the risk is 0.

## Understand The Problem

- `w[i]` counts only while station `i` is a choke station.
- The metro is connected at the start, so a new track can never add risk.
- The answer is the total risk minus the best load one track can heal.

> **Note:** A **block** is a largest part with no choke station of its own. A single track between two stations can be a block too.

## Coming Up With The Solution

### Example 1: a middle station with three arms

Take 5 stations with tracks 1-2, 2-3, 2-4, 4-5 and loads 1, 9, 1, 4, 1. Stations 2 and 4 are choke stations, risk 13. Three blocks meet at 2, two at 4. A track 1-5 heals 4 but not 2, because 3 still hangs on 2. The answer is 9.

**Why this example?** Both choke stations are inside the path from 1 to 5, yet only one is healed.

### Brute force

Try every pair as the new track and close every station in turn. With 30000 stations there are about 450 million pairs before the first check.

### Optimal

The blocks and the choke stations form a tree. A new track between two stations melts all blocks on the path between them into one. A choke station inside the path loses one block, so it is healed only if it had exactly two. Give those stations weight `w[i]`, all others 0, and find the heaviest path: keep the best arm below every station and block, and join the two best arms where they meet.

## Writing The Solution

Read the input, call `leastRisk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-track-fewer-choke-stations-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: giving weight to every choke station on the path. A station with three blocks still separates two of them.

**One new edge is one path in the block-cut tree, and it removes one block from each vertex inside it.**
