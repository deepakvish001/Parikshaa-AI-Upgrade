## Problem

**Split each server's memory between workers and an article cache, and rent as few servers as the promises allow.**

```text
Input
2
{"public": 2000, "members": 200, "ram_mb": 4096, "worker_mb": 128, "hits": [[0, 0], [512, 60], [1024, 80], [2048, 86], [3072, 88]], "hit_ms": 5, "miss_ms": 80, "member_ms": 200, "member_queries": 5, "db_limit": 1400, "member_limit_ms": 400, "server_price": 60, "budget": 430}
{"public": 2000, "members": 200, "ram_mb": 4096, "worker_mb": 128, "hits": [[0, 0], [512, 60], [1024, 80], [2048, 86], [3072, 88]], "hit_ms": 5, "miss_ms": 80, "member_ms": 200, "member_queries": 5, "db_limit": 1300, "member_limit_ms": 400, "server_price": 60, "budget": 550}

Output
{"servers": 7, "workers": 23}
memory:ok workers:ok database:ok member_time:ok cost:ok
{"servers": 9, "workers": 16}
memory:ok workers:ok database:ok member_time:ok cost:ok
```

23 workers leave just enough cache for 80% hits. A stricter database forces fewer workers and 2 more servers.

## Understand The Problem

- A cached article costs a few ms. A member page costs its full time, every time.
- The database is helped by free memory only, never by another server.
- A member's wait grows with `busy`, and the articles make the same workers busy.

> **Note:** The judge does not compare your design with ours. It runs yours.

## Coming Up With The Solution

### Example 1: one more worker, one step less cache

Say 10 workers leave a cache with 90% hits, and an 11th drops it to 80%. For 1000 articles, with 5 ms for a hit and 85 ms for a miss, the work goes from 13000 to 21000 ms. The workers grew by only 10%, but the work by more than 60%.

**Why this example?** Two things that look good apart, more workers and more cache, eat the same memory.

### Brute force

200 times 64 designs is 12800 for each case, too slow when each one is run.

### Optimal

Fix the workers. Now the hits, the queries and the work are known, and the database either holds or does not. The highest `busy` allowed is the smaller of 70% and 1 - `member_ms` / `member_limit_ms`. Divide the work by it, round up, and you have the fewest servers. There are at most 64 numbers of workers, so try each. Do not settle for the fewest or the most workers, because the hit rate falls several percent at once.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(workers · rows of hits) and the extra space is O(1).

Common mistake: Looking at the average page. Thousands of quick articles make it look fine while every member waits. Watch each kind of page by itself.

**Size the shared servers by the work of all pages, and judge the wait of the slow kind alone.**
