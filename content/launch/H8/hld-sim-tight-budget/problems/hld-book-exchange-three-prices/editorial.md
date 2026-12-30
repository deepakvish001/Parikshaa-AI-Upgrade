## Problem

**Pick a machine size, a number of replicas and a cache that together carry the peak within the budget.**

```text
Input
2
{"pages": 1000, "searches": 50, "writes": 200, "search_units": 10, "write_units": 5, "db_ms": 5, "limit_ms": 20, "apply_ms": 50, "lag_limit_ms": 200, "machines": [[1000, 30], [2000, 55], [4000, 140]], "hits": [[0, 0], [4, 60], [8, 80]], "gb_price": 5, "budget": 140}
{"pages": 1000, "searches": 50, "writes": 200, "search_units": 10, "write_units": 5, "db_ms": 5, "limit_ms": 20, "apply_ms": 50, "lag_limit_ms": 200, "machines": [[1000, 30], [2000, 55], [4000, 140]], "hits": [[0, 0], [4, 60], [8, 80]], "gb_price": 5, "budget": 120}

Output
{"size": 1, "replicas": 1, "cache_gb": 4}
database:ok read_time:ok lag:ok cost:ok
null
no design
```

The writes fill the smallest machine, so size 1 comes first; then a replica and a little cache are cheaper than size 2.

## Understand The Problem

- The cache removes repeated pages. A search is different each time, so it always reaches the database.
- A replica shares reads and repeats writes.
- A bigger machine helps with everything, but its price rises faster than its strength.

> **Note:** Lag is about the writes only. More replicas do not shorten it; a bigger machine does.

## Coming Up With The Solution

### Example 1: which purchase fits which work

Say the writes are 1500 units and the reads 3000. On machines of 2000 units each copy has no room at 75%, however many you buy. On 4000 units a copy may do 3000, so 1500 are left for reads and two copies are enough.

**Why this example?** The size decides whether replicas help at all. That is why it cannot be chosen last.

### Brute force

Each cache size up to 512 with each machine and each replica count is over 60000 designs, for every case.

### Optimal

Fix the size first, because it sets both the room on a copy and the price of a copy. Between two rows of `hits` the cache costs more and answers nothing more, so only the rows count. For one size and one row, more replicas never make a need worse apart from the cost; the first number that holds is the cheapest. That leaves at most 6 times 8 times 21 designs.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(sizes · rows of hits · replicas) and the extra space is O(1).

Common mistake: Adding replicas to a machine that is full of writes. Every new copy is born just as full.

**Ask first what the load is made of: cache for repeats, copies for reads, a bigger machine for writes.**
