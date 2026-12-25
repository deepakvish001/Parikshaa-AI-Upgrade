## Problem

**After every note, count the pairs of coins whose difference is known and equals `T` or `-T`.**

```text
Input   Output
5 5 3   1
1 2 3   2
3 4 3   4
2 3 0   4
1 4 5   5
5 1 3
```

Note 1 makes coins 1 and 2 differ by 3, one pair. Note 2 does the same for coins 3 and 4. Note 3 puts 2 and 3 at the same weight, which adds the pairs of coins 1, 3 and coins 2, 4.

## Understand The Problem

- Only coins linked by accepted notes have a known difference.
- A group never splits, so the count never goes down.
- With `T = 0` the pairs are coins of equal weight.

> **Note:** A clashing note or a repeated note leaves the groups and the count as they are.

## Coming Up With The Solution

### Example 1: two small groups

Take `T = 2`. One group has relative weights 0, 2, 2 and another has 0 and 4. A note joins them so that the second group lands on 4 and 8. The moved weight 4 finds two coins at 2, and weight 8 finds none. So 2 new pairs appear.

**Why this example?** Two coins of the big group share one weight, so a map must store counts, not just the presence of a value.

### Brute force

Recount all pairs of every group after each note. A group of 35000 coins has about 600 million pairs.

### Optimal

Each coin stores its group and its weight relative to the group. Each group has a list of members and a map from weight to count. To join, compute the shift, and swap so that the second group is the smaller one. For each moved weight look up `v + T` and `v - T` in the big map, only once if `T` is zero. Then add the moved coins. A coin moves only when its group at least doubles, so it moves at most 17 times.

## Writing The Solution

Read the input, call `pairCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coin-pairs-exactly-that-far-ap-run]]

The time complexity is O(n + q log q log q) and the extra space is O(n).

Common mistake: Adding moved coins to the map before all of them are counted, which counts pairs inside the small group again.

**Pairs are born only at a merge, and the smaller side can pay for counting them.**
