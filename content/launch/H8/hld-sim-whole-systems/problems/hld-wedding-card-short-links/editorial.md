## Problem

**Find servers, cache and shards that carry the worst hour, hold all links and stay within the budget.**

```text
Input
2
{"day": [[6, 200, 5], [12, 3000, 40], [6, 6000, 20]], "hits": [[0, 0], [8, 70], [16, 85]], "server_units": 2000, "miss_units": 4, "shard_rps": 1000, "shard_gb": 200, "link_bytes": 500, "keep_days": 400, "server_price": 10, "gb_price": 5, "shard_price": 40, "budget": 300}
{"day": [[6, 200, 5], [12, 3000, 40], [6, 6000, 20]], "hits": [[0, 0], [8, 70], [16, 85]], "server_units": 2000, "miss_units": 4, "shard_rps": 1000, "shard_gb": 200, "link_bytes": 500, "keep_days": 400, "server_price": 10, "gb_price": 5, "shard_price": 40, "budget": 280}

Output
{"servers": 9, "cache_gb": 8, "shards": 4}
servers:ok shards:ok disk:ok cost:ok
null
no design
```

the disk asks for 4 shards anyway, so a bigger cache would save only 2 servers for 40 more.

## Understand The Problem

- Servers and shards are sized for the worst part of the day, the disk for the whole day times the days kept.
- The worst part can differ: writes may peak in the morning and reads at night.
- A cache hit saves a request to a shard and also most of the work on a server.

> **Note:** The judge does not compare your design with ours. It sends the same day through yours.

## Coming Up With The Solution

### Example 1: a bigger cache that saves no shard

Say the disk needs 6 shards and a shard may take 800 requests a second. A small cache leaves 4000 requests: 5 shards would carry them, so 6 are rented. A bigger cache leaves 1000, and still 6 are rented. It can only pay for itself on the servers.

**Why this example?** The shards have two reasons to exist. Once the disk is the bigger one, fewer requests save nothing there.

### Brute force

Three loops over the full ranges make more than 3 million designs, and each runs the whole day.

### Optimal

Work out the disk's shards once, since no cache changes them. Then take each row of the table; a size between two rows costs more and answers no more. For that row, find the worst units and the worst requests over the day. One division gives the fewest servers, another the fewest shards, and the disk's number is the floor for the shards. More of either only adds to the price, so the fewest is right. Compare the whole price of each row, not a part of it.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows of hits · parts of the day) and the extra space is O(1).

Common mistake: Choosing the cache for the database alone. The hits also free servers, and on a site with costly misses that is the larger saving.

**Speed asks for shards at the peak, storage asks for them over the years; rent the larger number.**
