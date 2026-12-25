## Problem

**For each pair of rooms, find the fewest cables on their way that must be reset to get one channel.**

```text
Input   Output
6 3     1
1 2 7   1
1 3 7   0
2 4 7
2 5 2
3 6 4
4 6
5 3
6 6
```

For `4 6` the way has four cables on channels 7, 7, 7 and 4. Keeping 7 resets only the last one. `5 3` resets the single cable on channel 2. `6 6` has no cable.

## Understand The Problem

- Each cable is `a b c`, given in no order and in either direction.
- There are only 40 channels.
- A pair does not change anything for the next pair.

> **Note:** Keeping a channel that is already on the path is always best, so the answer is the path length minus the count of the most common channel.

## Coming Up With The Solution

### Example 1: two sides with different favourites

Room 1 has one side with channels 3, 3, 3 to room 4, and another with 8, 8 to room 6. From 4 to 6 the path has five cables. Channel 3 appears three times, so two cables are reset. Choosing a favourite on each side would wrongly give 0.

**Why this example?** It shows that the counts of the two sides must be added channel by channel before taking the largest.

### Brute force

For every pair, search for the path and count its channels. With 30000 rooms and 30000 pairs this is about 900 million steps.

### Optimal

Root the tree at room 1. Walk it once without recursion, and give each room a copy of its parent's 40 counts with one added. For rooms `u` and `v` with meeting room `t`, channel `c` appears `count[u][c] + count[v][c] - 2 * count[t][c]` times. Find `t` with a table of jumps of 1, 2, 4, ... steps. The path has `depth[u] + depth[v] - 2 * depth[t]` cables.

## Writing The Solution

Read the input, call `fewestChanges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hostel-cable-one-chann-run]]

The time complexity is O((n + q) · (40 + log n)) and the extra space is O(n · (40 + log n)).

Common mistake: taking the largest count on each side of the meeting room and adding them. The two sides must use the same channel.

**Counts from the root can be subtracted, so any path is three rows of numbers.**
