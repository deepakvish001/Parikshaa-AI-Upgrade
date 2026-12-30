## Problem

**Choose a CDN share for each region and a fleet at home so that both groups of listeners are served in time, within the budget.**

```text
Input
2
{"near": {"rps": 800, "origin_ms": 40, "edge_ms": 10, "cdn_price": 60}, "far": {"rps": 200, "origin_ms": 260, "edge_ms": 30, "cdn_price": 300}, "hit_percent": 90, "server_rps": 300, "serve_ms": 30, "near_limit_ms": 120, "far_limit_ms": 150, "server_price": 40, "budget": 130}
{"near": {"rps": 800, "origin_ms": 40, "edge_ms": 10, "cdn_price": 200}, "far": {"rps": 200, "origin_ms": 260, "edge_ms": 30, "cdn_price": 300}, "hit_percent": 90, "server_rps": 300, "serve_ms": 30, "near_limit_ms": 120, "far_limit_ms": 150, "server_price": 40, "budget": 222}

Output
{"near_cdn": 10, "far_cdn": 7, "servers": 1}
origin:ok near_time:ok far_time:ok cost:ok
{"near_cdn": 3, "far_cdn": 9, "servers": 3}
origin:ok near_time:ok far_time:ok cost:ok
```

With a cheap near price, all near traffic goes to the CDN and 1 server is enough. With a dear one, 3 servers win.

## Understand The Problem

- Distance cannot be bought away with servers. Only the edge shortens the way.
- A request that is not found at the edge pays for both ways and still loads the origin.
- Any share, near or far, lowers `busy`, and so the wait of everybody.

> **Note:** The judge does not compare your design with ours. It runs yours.

## Coming Up With The Solution

### Example 1: two reasons to buy the same CDN

Say a server may take 350 requests a second and costs 70. The CDN finds 90% at the edge. 1000 near requests a second through it take 900 off the origin, worth about 2.6 servers, so 180. If the CDN asks 150 for them, use it even though near listeners were never slow. If it asks 250, keep them at home.

**Why this example?** Near traffic is a question of price, far traffic a question of time first.

### Brute force

All designs are 121 times 200, so 24200 for each case, and each must be run.

### Optimal

There are only 121 pairs of shares, so take them all. For one pair, more servers never hurt the load or the times, so halve the range from 1 to 200 to find the fewest that hold. That is about 9 runs of the simulator. Keep the smallest bill. Do not settle the regions one after the other: a bigger far share also frees the origin, and may save a server that near listeners would have paid for.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(121 · log servers) and the extra space is O(1).

Common mistake: One mean over all listeners. 800 quick ones at home hide 200 slow ones abroad.

**Buy the edge for distance where people are far, and for load only where it is cheaper than servers.**
