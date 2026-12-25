## Problem

**Give every island a level so that the promises hold and the total of costs and losses is smallest.**

```text
Input     Output
3 2 2     11
1 8
9 2
5 5
1 2 1 3
2 3 1 0
```

Levels 1, 2 and 1 give costs 8 and one loss of 3; no other choice is cheaper than 11.

## Understand The Problem

- A loss grows with the gap and works in one direction only.
- A promise is a hard limit on a difference, possibly negative.
- The answer can pass 32 bits.

> **Note:** With only one level there is nothing to choose, and a negative promise cannot be kept.

## Coming Up With The Solution

### Example 1: two islands, three levels

Let island A cost 0, 4, 9 and island B cost 9, 4, 0, with a loss of 1 per level when B is above A. Choosing A = 1 and B = 3 costs 0 plus 2 for the gap, so 2. Choosing both at level 2 costs 8.

**Why this example?** It shows that paying a loss can be much cheaper than agreeing.

### Brute force

Try all K to the power n assignments and check every condition. With 40 islands and 20 levels this is hopeless.

### Optimal

For island u make nodes meaning "level of u at least k". The first is the source, and after level K comes the sink. The chain edge from k to k+1 has capacity cost of level k, and a backward edge is infinite, so the cut takes each chain once. The loss w is an edge from "u at least k" to "v at least k" for k from 2 to K: exactly as many are cut as the gap. A promise says that u at least k forces v at least k minus w, an infinite edge, or an edge to the sink when that level is above K. The maximum flow is the answer, and an infinite flow means -1.

## Writing The Solution

Read the input, call `leastTrouble`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:island-ice-price-levels-peace-run]]

The time complexity is O(V² · E) at worst, much faster in practice, with V about n · K and the extra space is O(V + E).

Common mistake: forgetting the backward infinite edges, which lets a chain be cut twice and save losses it should pay.

**Ordered choices with difference penalties are a minimum cut over level chains.**
