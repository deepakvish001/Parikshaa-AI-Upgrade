## Problem

**Find the fewest roads in a ride from the depot back to the depot that never repeats a road.**

```text
Input   Output
7 8     5
1 2
1 3
2 4
3 5
4 5
4 6
6 7
7 4
```

Points 4 and 5 are reached through different first roads, from 2 and from 3. The road between them completes the round of 5 roads.

## Understand The Problem

- The answer is at least 3, since one road cannot be ridden twice.
- A ring that does not pass through the depot does not help.
- `-1` means every way out has only one way back.

> **Note:** The shortest such round visits no point twice, so it is a loop through point 1.

## Coming Up With The Solution

### Example 1: two rings at the depot

Take roads 1-2, 2-3, 3-1 and 1-4, 4-5, 5-6, 6-1. From the depot the first ring is closed by road 2-3, giving 1 + 1 + 1 = 3. The other gives 4. The answer is 3.

**Why this example?** Two rings of different sizes show that we take the smallest closing road.

### Brute force

Try every path from the depot that visits no point twice. The number of paths grows exponentially.

### Optimal

Run one breadth-first search from the depot. Each point gets its distance and a label: the neighbour of the depot its path starts with. A road `u-v` away from the depot with two different labels gives two paths that share only the depot, so it closes a round of `dist[u] + dist[v] + 1`. The shortest round always contains such a road, so the minimum over all of them is the answer.

## Writing The Solution

Read the input, call `shortestRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shortest-courier-round-from-th-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: taking any road that closes a ring in the search. If both ends have the same label, the two paths share the first road, and that road would be used twice.

**Label the branches of the search; a road between two branches closes a loop through the start.**
