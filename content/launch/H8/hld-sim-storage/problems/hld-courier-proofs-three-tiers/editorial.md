## Problem

**Find the days in hot and in warm that respect the room, answer enough reads from hot, keep the mean read quick and keep the monthly bill within the budget.**

```text
Input
2
{"gb_day": 10, "keep_days": 100, "reads": [[0, 5000], [5, 300], [20, 20], [60, 1]], "hot_room": 300, "hot_percent": 80, "read_ms": [20, 100, 4000], "limit_ms": 100, "price": [200, 80, 20], "fee": [0, 1, 10], "warm_min": 10, "budget": 118000}
{"gb_day": 10, "keep_days": 100, "reads": [[0, 500], [5, 30], [20, 2], [60, 1]], "hot_room": 300, "hot_percent": 80, "read_ms": [20, 100, 4000], "limit_ms": 100, "price": [200, 80, 20], "fee": [0, 1, 10], "warm_min": 10, "budget": 90000}

Output
{"hot_days": 20, "warm_days": 40}
room:ok hot_reads:ok read_time:ok cost:ok
{"hot_days": 5, "warm_days": 50}
room:ok hot_reads:ok read_time:ok cost:ok
```

The same photos and prices ask for 20 hot days when they are read a lot and for 5 when they are not.

## Understand The Problem

- A tier has two prices: for keeping a GB and for reading it back.
- One slow read from cold weighs as much in the mean as hundreds of quick ones.
- The smallest bill of warm is paid in full even when photos stay for one day.

> **Note:** The model shows a normal day, long after the start. In the first months less is stored and the bill is smaller.

## Coming Up With The Solution

### Example 1: one age, two tiers

Say a day of photos is 50 GB. Warm costs 60 paise a GB and no fee, cold 20 paise and a fee of 8 for each read. Cold saves 2000 paise a month on this age. With 5 reads a day the fees are 30 times 5 times 8, or 1200, so cold wins. With 10 reads they are 2400, so warm wins.

**Why this example?** The border lies where the fees equal the saving. It depends on how often an age is read, not on how old it is.

### Brute force

Up to 180 times 180 pairs, each walking over 180 ages, are nearly six million steps a case.

### Optimal

Build the running total of reads by age. The reads of a tier are then the difference of two totals, so a pair of days costs only a few sums. The room gives the most hot days, the share of hot reads gives the fewest. For each number between them try every end of warm, drop the pairs that are too slow, and keep the cheapest. The smallest bill of warm makes the price jump, which is why no short cut is taken here.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(keep²) and the extra space is O(keep).

Common mistake: Reading only the price of a GB. The bill has a second part, the reads, and the time limit has to hold too.

**Move a file to a colder tier when its reads have faded, and check the fees before you trust the cheap GB.**
