## Problem

**Find the fastest way for the signal to get from tower 1 to tower n, counting travel and dial turning.**

```text
Input          Output
3 2 10 2 3 1   19
1 2 5 9
2 3 4 1
```

The only route is 1, 2, 3. The dial goes down to 9 for the first link and up to 1 for the second, so the turning costs 6 and 4 and the travel 5 and 4.

## Understand The Problem

- Turning cost depends on the channel you come with and the channel you want.
- Up and down have different prices, and the dial is a circle.
- A tower can be visited again with another channel.

> **Note:** What matters at a tower is the pair (tower, channel), not the tower alone.

## Coming Up With The Solution

### Example 1: one busy tower

Tower 2 has links on channels 2, 50 and 98 of a dial of 100. Join 2 with 50, 50 with 98 and 98 with 2. From 98 the way to 2 is 4 steps up through the closing edge.

**Why this example?** A turn to any channel is a walk along neighbouring channels, so three pairs of edges replace all the pairs.

### Brute force

Dijkstra on (tower, channel) that tries every link of the tower. A tower with 30000 links gives about 900 million tries, far too slow.

### Optimal

Make a node for each (tower, channel) that has a link, plus the start. A link joins the two nodes of its channel with cost t. At each tower sort the channels and join each to the next around the circle: cost a times the gap going up and b times the gap going down. The shortest walk on this circle is exactly the best turn. Run Dijkstra from (1, s) and stop at the first node of tower n.

## Writing The Solution

Read the input, call `fastestSignal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:test-signal-tuning-dial-route-run]]

The time complexity is O(m log m) and the extra space is O(m).

Common mistake: keeping one best time per tower. A slower arrival with a better channel can win later.

**When all pairs are too many, look for a line or a circle that the cost walks along.**
