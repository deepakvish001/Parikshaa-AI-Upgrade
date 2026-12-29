## Problem

**Find the machine type and the number of shards that hold the data of the last year and the writes of the peak, keep the owner search quick, and stay within the budget.**

```text
Input
2
{"gb_now": 9000, "gb_year": 1000, "years": 3, "writes": 2000, "big_percent": 125, "hot_percent": 150, "find_ms": 20, "ask_ms": 5, "limit_ms": 100, "machines": [[2000, 1000, 100], [4000, 1000, 210]], "budget": 1000}
{"gb_now": 9000, "gb_year": 1000, "years": 3, "writes": 2000, "big_percent": 125, "hot_percent": 150, "find_ms": 20, "ask_ms": 5, "limit_ms": 60, "machines": [[2000, 1000, 100], [4000, 1000, 210]], "budget": 1100}

Output
{"machine": 0, "shards": 10}
size:ok writes:ok search:ok cost:ok
{"machine": 1, "shards": 5}
size:ok writes:ok search:ok cost:ok
```

The cheap machine needs 10 shards for its small disk; when the search may ask only 8, the bigger disk with 5 shards is left.

## Understand The Problem

- Data and writes are two separate questions to the same shards.
- The fullest shard decides, not the average one.
- Each new shard makes a search over all shards longer.

> **Note:** A lookup by plot number asks one shard only. The search by owner is slow because the records are not split by owner.

## Coming Up With The Solution

### Example 1: two needs, one set of shards

Say the data would fill 7 disks and the writes would keep 4 machines busy. With 7 shards every machine still has room for writes, so nothing more is needed. If the writes grow to 9 machines, 9 shards are built and the disks stay partly empty.

**Why this example?** The answer jumps from one need to the other. Whoever looks at one of them only is right half of the time.

### Brute force

At most 5 types with 200 shards each are 1000 designs a case, which is quick enough here.

### Optimal

For each type divide twice: the data by the room on a disk, the writes by the room for writes, each with its own percent for the fullest shard. Take the larger result, and remember that one single shard has no uneven share. More shards than that cost more and make the search longer, so only this number is worth a check for each type.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(machines) and the extra space is O(1).

Common mistake: Adding the two numbers of shards, or sizing by the data alone because it is the number everybody knows.

**Size the shards once by data and once by writes, for the fullest shard, and build the larger number.**
