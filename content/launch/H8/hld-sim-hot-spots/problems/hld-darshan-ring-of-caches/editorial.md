## Problem

**Choose nodes, points and a local layer so that every node has room, on a normal evening and when one of them fails.**

```text
Input
2
{"items": [[1501, 5000], [2622, 900], [3743, 800], [4864, 600], [5985, 500], [7106, 400]], "apps": 20, "ttl_s": 5, "node_rps": 2000, "max_points": 12, "node_price": 100, "local_price": 2, "budget": 320}
{"items": [[1501, 5000], [2622, 900], [3743, 800], [4864, 600], [5985, 500], [7106, 400]], "apps": 20, "ttl_s": 5, "node_rps": 2000, "max_points": 12, "node_price": 100, "local_price": 2, "budget": 230}

Output
{"nodes": 2, "points": 4, "local": 3}
load:ok one_down:ok table:ok cost:ok
null
no design
```

Keeping 3 items cuts 8200 reads to 1512. Then the points decide whether 2 nodes can share them.

## Understand The Problem

- The ring gives an item to one node. It knows nothing of how hot the item is.
- When a node dies, each of its points hands its arc to the next point. With several points the arcs go to several nodes.
- The local layer takes the hottest items off the ring, but every app server still asks for them once in `ttl_s` seconds.

> **Note:** The hash is a formula, so the ring is the same every time. What looks like luck can be tried out before the festival.

## Coming Up With The Solution

### Example 1: what a kept item still costs

Say 60 app servers keep an item for 4 seconds. The ring sees 60 / 4 = 15 reads a second of it, whether 1000 or 100000 people a second look at the page.

**Why this example?** This is why the hottest items belong there: the price for an item is the same, but the first ones take off the most reads.

### Brute force

12 numbers of nodes, 40 of points and 21 local layers are about 10000 designs. Each one is run once for the normal evening and once for every node that may fail.

### Optimal

Look at what each number can spoil. A bigger local layer costs money and nothing else: no node gets busier. So for each number of nodes the rest of the budget buys the biggest one, and that loop is gone. Points cost nothing but room in the table, yet more of them can be worse on this very ring, so try each. Look at the normal load first; it is quick and rules out most designs before the failures are played through.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(nodes · points) runs of the simulator and the extra space is O(nodes · points).

Common mistake: Buying nodes against a hot key. If the video segment alone has 5000 reads and a node takes 2000, the twelfth node helps as little as the third.

**Virtual nodes spread keys, not reads: a key hotter than a node must be answered before the ring.**
