## Problem

**Find servers, cache and replicas that carry the peak, answer quickly and stay within the budget.**

```text
Input
2
{"reads": 6000, "writes": 100, "server_rps": 1000, "db_rps": 1000, "db_ms": 10, "limit_ms": 12, "hits": [[0, 0], [4, 60], [8, 80], [16, 90]], "server_price": 10, "gb_price": 5, "replica_price": 60, "budget": 260}
{"reads": 6000, "writes": 100, "server_rps": 1000, "db_rps": 1000, "db_ms": 10, "limit_ms": 12, "hits": [[0, 0], [4, 60], [8, 80], [16, 90]], "server_price": 10, "gb_price": 5, "replica_price": 60, "budget": 150}

Output
{"servers": 9, "cache_gb": 16, "replicas": 0}
servers:ok database:ok read_time:ok cost:ok
null
no design
```

16 GB of cache leave only 600 reads for the primary, which is cheaper here than any replica.

## Understand The Problem

- The app servers see every request, whatever the cache does behind them.
- The cache takes reads away from the database. Replicas share out what is left.
- A replica at 80% is allowed, but its answers are five times slower than at rest.

> **Note:** The judge does not compare your design with ours. It sends the same traffic through yours.

## Coming Up With The Solution

### Example 1: room for reads on a replica

Say a database machine takes 2000 a second and there are 500 writes. At 80% it may carry 1600, so 1100 are left for reads. For 5000 reads you need 5 replicas. Without the writes, 4 would do.

**Why this example?** The part of the writes is paid again on each copy. Forget it and the design is one replica short.

### Brute force

Three loops over all ranges make more than 13 million designs, and each has to be run.

### Optimal

Take the three choices apart. The servers depend on the load alone, so one division gives them. For the cache only the sizes in the table matter, at most 8. For each, count the replicas up from 0 and stop at the first that holds: another one only adds to the price. That is at most 8 times 51 designs, and the cheapest of them is compared with the budget.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows of hits · replicas) and the extra space is O(1).

Common mistake: Sizing by one need at a time. A design can carry the load and still be too slow, because a machine that is 79% busy makes each read wait.

**A cache removes reads, a replica only shares them, and writes are paid on every copy.**
