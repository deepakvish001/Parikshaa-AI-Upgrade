## Problem

**Reshape the audiobook library so that five times the listeners cost at most twice the bill.**

```text
Input
2
{"listeners": 800, "kbps": 64, "sitting_s": 600, "server_rps": 500, "save_rps": 200, "file_mbps": 100, "line_kbps": 800, "near_ms": 50, "far_ms": 650, "start_ms": 1200, "hits": [[0, 0], [10, 50], [20, 75]], "server_price": 10, "shard_price": 40, "file_price": 50, "gb_price": 6, "fixed": 20, "bill": 160, "today": {"chunk_s": 5, "edge_gb": 0, "servers": 1, "shards": 2, "file_servers": 1}}
{"listeners": 800, "kbps": 64, "sitting_s": 600, "server_rps": 500, "save_rps": 200, "file_mbps": 100, "line_kbps": 800, "near_ms": 50, "far_ms": 650, "start_ms": 1200, "hits": [[0, 0], [10, 50], [20, 75]], "server_price": 10, "shard_price": 40, "file_price": 50, "gb_price": 6, "fixed": 10, "bill": 150, "today": {"chunk_s": 5, "edge_gb": 0, "servers": 1, "shards": 2, "file_servers": 1}}

Output
{"chunk_s": 10, "edge_gb": 10, "servers": 2, "shards": 3, "file_servers": 2}
servers:ok shards:ok files:ok start:ok cost:ok
null
no design
```

Longer chunks halve the requests, and a small edge store pays back the start time that they cost.

## Understand The Problem

- `chunk_s` is one number with four effects: requests, saves, wasted audio and start time.
- The edge store takes audio away from the file servers and shortens the start.
- `fixed` is paid once, whatever the traffic. It is why twice the bill can be enough at all.

> **Note:** `today` need not be kept in any part. It shows a shape that was right for a smaller library.

## Coming Up With The Solution

### Example 1: the two halves of the bill

Say today has 6 shards and 1 file server. Five times that is 30 shards and 5 file servers. Chunks three times as long bring the shards back to 10. An edge that sends 80% of the audio leaves one file server.

**Why this example?** Neither change alone is enough. Each makes one half of the bill smaller, and the longer chunk is only allowed because the edge is near.

### Brute force

Five loops over the ranges are more than 10^12 designs.

### Optimal

Choose the pair first: chunk length and edge size. There are 29 lengths and at most 8 useful sizes. For each pair check the start. Then servers and shards follow from the requests, and file servers from the audio that the edge leaves, wasted part included. All three are rounded up. Each of them serves one need only, so fewer is always better and none can help another. Keep the cheapest pair.

## Writing The Solution

Read the input, call `redesign`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(chunk lengths · rows of hits) and the extra space is O(1).

Common mistake: Multiplying the old design by five and then hunting for discounts. The price grows with every listener as before; only another shape changes what a listener costs.

**When traffic grows faster than money, change what one user costs, not how many machines you buy.**
