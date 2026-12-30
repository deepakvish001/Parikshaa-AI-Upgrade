## Problem

**Choose servers and a cache size so that the misses stay under the database's limit and the bill is within the budget.**

```text
Input
2
{"shelves": [[10000, 1200], [40000, 600], [150000, 200]], "titles_per_gb": 10000, "hit_ms": 1, "miss_ms": 20, "db_limit": 500, "server_price": 40, "gb_price": 60, "budget": 385}
{"shelves": [[10000, 1200], [40000, 600], [150000, 200]], "titles_per_gb": 10000, "hit_ms": 1, "miss_ms": 20, "db_limit": 500, "server_price": 40, "gb_price": 60, "budget": 375}

Output
{"servers": 5, "cache_gb": 3}
servers:ok database:ok cost:ok
null
no design
```

With dear memory, 3 GB are just enough for the database, and 5 servers do the rest of the work.

## Understand The Problem

- The first GB hold the titles everybody opens. Later GB hold titles that few people ask for.
- The database sees only misses. Adding app servers does nothing for it.
- A miss is also far more work for the app server, because it builds the page.

> **Note:** The judge does not compare your design with ours. It runs yours.

## Coming Up With The Solution

### Example 1: one GB against one server

Say a server may do 700 ms of work in a second, a hit costs 1 ms and a miss 11 ms. One more GB turns 140 misses into hits. That saves 140 times 10, so 1400 ms: exactly 2 servers. If a GB costs less than 2 servers, buy it, even if the database was fine without it.

**Why this example?** It puts both prices on the same scale: what does one GB save in servers?

### Brute force

All pairs are 200 times 257, over 51000 designs, each run in the simulator. For 10 cases that is slow.

### Optimal

Let one number lead. For each cache size from 0 to 256, the simulator gives the misses and the work. Drop the size when the misses are above the limit. Otherwise one division, rounded up, gives the fewest servers at 70%. Keep the cheapest pair, and compare it with the budget at the end. Do not stop early: the bill can rise by a GB and then fall when a whole server goes.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(gb · shelves) and the extra space is O(1).

Common mistake: Sizing the cache for the database alone, and only then the servers. Each step is right, and the sum is too dear.

**A cache protects the database and also takes work off the servers, so weigh each GB against both.**
