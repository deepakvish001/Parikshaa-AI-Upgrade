## Problem

**Fill exactly `t` minutes with as many different places as possible.**

```text
Input     Output
4 10      3
5 2 3 8
```

With `t = 10` and places of 5, 2, 3 and 8 minutes, the fills are 5+2+3 and 2+8. The first has more places, so the answer is 3.

## Understand The Problem

- A place is visited at most once.
- The total time must be exactly `t`, not less.
- Among exact fills, only the number of places matters.

> **Note:** A total that cannot be made is different from a total made with 0 places, so use -1 for it.

## Coming Up With The Solution

### Example 1: a case where picking short places first fails

Take `t = 9` and places of 2, 3, 4 and 5 minutes. The fills are 4+5 and 2+3+4. The table first learns totals 2, 3 and 5 from the first two places, then 4, 6, 7 and 9, and total 9 keeps 3 places from 2+3+4.

**Why this example?** It shows that for the same total we must keep the bigger count.

### Brute force

Check every set of places. With 100 places there are 2^100 sets.

### Optimal

Let `best[s]` be the largest number of places that fill exactly `s` minutes. Set `best[0] = 0` and every other value to -1. For a place of `x` minutes, if `s - x` can be made, then `s` can be made with `best[s - x] + 1` places. Keep the larger value. Walk `s` from `t` down to `x`, so that one place is not used twice.

## Writing The Solution

Read the input, call `mostPlaces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:day-trip-most-places-exact-hou-run]]

The time complexity is O(n · t) and the extra space is O(t).

Common mistake: treating -1 as a count and adding 1 to it, which makes impossible totals look possible.

**A subset table can store the best count, not just yes or no.**
