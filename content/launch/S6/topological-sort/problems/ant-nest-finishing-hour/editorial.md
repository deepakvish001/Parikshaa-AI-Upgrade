## Problem

**Find when all rooms are dug, or report that a circle makes it impossible.**

```text
Input     Output
4 3       11
3 5 2 4
1 3
2 3
3 4
```

Room 3 must wait for the slower of rooms 1 and 2, which is room 2 at hour 5. Then room 3 takes 2 hours and room 4 takes 4 more, giving 11.

## Understand The Problem

- `t_i` is the digging time of room `i`.
- A room starts only when all the rooms before it are complete.
- Rooms that do not depend on each other are dug at the same time.

> **Note:** The answer can reach 4·10^13, so use a 64-bit integer.

## Coming Up With The Solution

### Example 1: the slow short way

Take 3 rooms with times 2, 9 and 3, and rules `1 3` and `2 3`. Rooms 1 and 2 end at hours 2 and 9. Room 3 starts at 9 and ends at 12.

**Why this example?** The room with the faster parent still has to wait for the slow one, so we take the largest finishing hour, not the first.

### Brute force

Apply all rules again and again until no start time changes. A chain of 40000 rooms can need 40000 rounds of 40000 rules.

### Optimal

Process a room only after all the rooms before it. Its end is `start + t`. Push that end to each later room as a lower limit for its start, keeping the largest. A room in a circle never becomes ready, so if fewer than `n` rooms are processed, print `-1`.

## Writing The Solution

Read the input, call `nestReadyHour`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ant-nest-finishing-hour-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: adding all times together, or forgetting the circle check.

**Longest path in a graph without circles is one pass in topological order.**
