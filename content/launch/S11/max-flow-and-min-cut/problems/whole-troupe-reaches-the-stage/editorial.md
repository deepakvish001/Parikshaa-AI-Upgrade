## Problem

**Find the earliest minute by which all dancers can reach the stage through passages with a limit per minute.**

```text
Input   Output
3 2 3   4
1 2 2
2 3 1
```

One dancer can enter the last passage each minute. Entries at minutes 1, 2 and 3 give arrivals at minutes 2, 3 and 4.

## Understand The Problem

- The limit is on dancers entering in one minute, not on the passage in total.
- Waiting is free and rooms have no limit.
- No route at all gives -1.

> **Note:** The answer is small: at most n + k - 2.

## Coming Up With The Solution

### Example 1: a short narrow way and a long wide one

Take a direct passage that lets 1 dancer in a minute, and a route of three passages that lets 5. With 3 dancers the direct passage is enough: they arrive at minutes 1, 2 and 3. With 10 dancers, by minute 3 the direct passage has brought 3 and the long route 5, which is 8. By minute 4 they have brought 4 and 10, so the answer is 4.

**Why this example?** The best plan depends on how many dancers there are. One fixed route is wrong for some k.

### Brute force

Keep how many dancers stand in every room and try all moves, minute after minute. The number of states explodes.

### Optimal

Time can be put into the graph. Make a node for each room at each minute, join a room to itself in the next minute for waiting, and join u at minute t to v at minute t + 1 with capacity c. A flow in this graph is a timetable for the dancers. Add layers one by one, keep the old flow, and augment until it reaches k. The first such minute is the answer. A shortest route has at most n - 1 passages and then at least one dancer arrives per minute, so n + k - 2 layers are always enough.

## Writing The Solution

Read the input, call `minutesToStage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:whole-troupe-reaches-the-stage-run]]

The time complexity is O(k · (n + m) · (n + k)) and the extra space is O((n + m) · (n + k)).

Common mistake: using one route, or dividing by the maximum flow of the plain map.

**When time matters and the limits are per minute, copy the graph for every minute.**
