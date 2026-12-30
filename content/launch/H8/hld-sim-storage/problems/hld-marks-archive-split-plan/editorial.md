## Problem

**Find the shards at the start, the shards at the end and the year of the split that carry every year, move little enough and cost least.**

```text
Input
2
{"years": 5, "gb_first": 1200, "gb_year": 500, "rps_first": 1000, "rps_year": 300, "shard_gb": 500, "shard_rps": 1000, "move_gb": 1700, "price": 10, "budget": 340}
{"years": 5, "gb_first": 1200, "gb_year": 500, "rps_first": 1000, "rps_year": 300, "shard_gb": 500, "shard_rps": 1000, "move_gb": 700, "price": 10, "budget": 360}

Output
{"now": 5, "later": 8, "split_year": 2}
size:ok load:ok moved:ok cost:ok
{"now": 4, "later": 8, "split_year": 1}
size:ok load:ok moved:ok cost:ok
```

A lower limit on moved data turns the plan from 5 and then 8 shards into 4 and then 8, one year earlier.

## Understand The Problem

- The last year before the split sizes the start, the last year of all sizes the end.
- An early split moves less, because there is less data, but the bigger number is then paid for longer.
- How much moves depends on the two numbers together, not on how far apart they are.

> **Note:** Many systems cut the data into a fixed number of small parts and move whole parts, which moves less. This model shows why they do it.

## Coming Up With The Solution

### Example 1: from 6 shards to more

Say 3000 GB lie on 6 shards and 8 are needed. The least common multiple of 6 and 8 is 24, so 6 of 24 parts stay and 2250 GB move. With 9 shards it is 18, 6 parts stay and 2000 GB move. With 12 shards half stays and 1500 GB move.

**Why this example?** One shard above the need already saves 250 GB, and it costs far less than the doubling. Such plans are easy to miss.

### Brute force

64 values of `now`, 64 of `later` and 10 years make 40960 plans a case, and each one runs through all years.

### Optimal

First find the fewest shards of each year. Running on the last number from the start is always a plan as long as it is at most 64, so begin with it. Then, for each `split_year`, raise `now` from the fewest it can be, and for each `now` do the same with `later`. The first `later` that moves little enough is the cheapest for this `now`. Leave as soon as the price is no better than the best one.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(years · 64²) and the extra space is O(years).

Common mistake: Taking the fewest shards for both parts. The two numbers must also fit each other, or the split moves nearly the whole archive.

**Choose today's number of shards with the next one in mind, because the pair decides how much must move.**
