## Problem

**Find resizers, sizes, hot days and CDN days that keep the queue short and the views quick within the budget.**

```text
Input
2
{"uploads": [2000, 10000, 4000], "copies_hour": 2000, "wait_hours": 1, "table": [[100, 400], [160, 250], [250, 160], [400, 120]], "views": [200, 80, 20, 10], "cdn_percent": 80, "origin_gb": 40, "fast_percent": 90, "resizer_price": 100, "hot_price": 60, "cold_price": 10, "cdn_price": 20, "fetch_price": 30, "budget": 1550}
{"uploads": [2000, 10000, 4000], "copies_hour": 2000, "wait_hours": 1, "table": [[100, 400], [160, 250], [250, 160], [400, 120]], "views": [200, 80, 20, 10], "cdn_percent": 80, "origin_gb": 40, "fast_percent": 90, "resizer_price": 100, "hot_price": 60, "cold_price": 10, "cdn_price": 20, "fetch_price": 30, "budget": 1500}

Output
{"resizers": 8, "sizes": 3, "hot_days": 2, "cdn_days": 0}
queue:ok origin:ok fast:ok cost:ok
null
no design
```

3 sizes make a view small enough to do without the CDN, and here resizers are cheap.

## Understand The Problem

- The resizers depend on the uploads and on the number of sizes, never on the days.
- The number of sizes touches everything: work, room in the store, and the bytes of each view.
- The CDN and the hot store both keep views away from the cold store, at different prices.

> **Note:** The judge does not compare your design with ours. It runs the same event through yours.

## Coming Up With The Solution

### Example 1: is one more size worth it

Say a second size needs 4 more resizers at 100 each, and it cuts a view from 400 KB to 250 KB. With 200 thousand views, 30 GB less are sent. At 20 a GB that saves 600, more than the 400 for the resizers. With 100 thousand views it saves 300 and is not worth it.

**Why this example?** The same choice is right for a much viewed event and wrong for a quiet one, so no fixed number of sizes can win.

### Brute force

All designs in the ranges are 300 × 4 × 15 × 15, that is 270,000 simulations for one case.

### Optimal

Fix the sizes first. Then the fewest resizers come from the queue alone: more of them always shorten it, so a binary search finds the number. What is left is the pair of hot days and CDN days, at most 225 pairs. Go through all of them, because one more CDN day can make one hot day less right. Drop the pairs that break `origin` or `fast`, price the others, and keep the cheapest over all 4 sizes.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(sizes · (D · D · D + hours · log resizers)) and the extra space is O(D).

Common mistake: Choosing the cheapest number of sizes for the resizers and the store, and looking at the traffic later. By then the large views have already made the CDN necessary.

**Work is paid once for each photo, bytes are paid on each view, so count the views before you choose the sizes.**
