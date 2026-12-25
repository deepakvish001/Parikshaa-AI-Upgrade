## Problem

**Stations are washed in ranges. Add up the longest pause of each station, with the running one.**

```text
Input      Output
4 5        19
3081       17
1 2 1 2    20
2 5 1 4
1 6 2 4
2 7 1 3
2 16 3 4
```

At minute 5 only station 3 still has a record above its running pause. At minute 16 the pauses of stations 3 and 4 have passed both of their records.

## Understand The Problem

- A record can grow without any event, just because time goes on.
- A wash ends the running pause, but the record stays.

> **Note:** At minute 0 every running pause is 0 and starts now.

## Coming Up With The Solution

### Example 1: three stations with one common wash

The records are 2, 4 and 7, all washed at minute 10. The first grows from minute 12, the second from 14. At minute 15 the values are 5, 5 and 7. A wash now leaves 5, 5 and 7: the first two have become one group.

**Why this example?** It shows how growing records meet and never part again by themselves.

### Brute force

Work station by station. That is 450000 · 16000 = 7.2 billion steps.

### Optimal

Take a block whose stations share the last wash `s`. All its growing records are equal to `t - s`, and all others are larger. So the growing ones are the smallest group. Keep its value, count and state, the second smallest record and the sum of the rest. The sum is then a straight line in `t` until the wake minute: `s + smallest`, or `s + second` while the group grows. Before each event, open only blocks whose wake minute has come. When `second` is reached, two groups join for good, and this pays for the steps. A wash of a whole such block is one change. A block with different washes is opened, and it has one common wash afterwards.

## Writing The Solution

Read the input, call `drySpells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-time-without-cleaning-run]]

The time complexity is O((n + q log n) log n) amortized and the extra space is O(n).

Common mistake: starting the growth without looking at the second group. After a long pause it may have been passed as well.

**Do not follow each record. Store when the next one will wake up.**
