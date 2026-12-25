## Problem

**Turn each random number below `k` into a free player, by the stand-in rule.**

```text
Input     Output
6 2 4     0 4 2 4
5 3
0 3 2 3
```

`k` is 4. Resting number 3 is below 4, and free number 4 is its stand-in. So the draw `3` gives player 4.

## Understand The Problem

- `k = n - m` is the count of free players.
- The resting numbers come in any order.
- `n` can be a billion, but `m` and `q` are at most 50000.

> **Note:** The low resting numbers and the high free numbers are always equally many, because both count the holes below `k`.

## Coming Up With The Solution

### Example 1: two holes, two stand-ins

Take 8 players with 1, 2 and 6 resting, so `k` is 5. The low resting numbers are 1 and 2. The free numbers from 5 up are 5 and 7. So 1 becomes 5 and 2 becomes 7. The draw `2` gives player 7.

**Why this example?** Number 6 is resting above `k`, so the search for a stand-in has to step over it.

### Brute force

Build a list of all `k` numbers and patch the resting ones. With `n` near a billion this needs gigabytes of memory.

### Optimal

A random number below `k` already points to a free player unless that number is resting. So only those few need help. Sort the resting numbers. Walk a pointer upward from `k`, skipping resting numbers, and give each low resting number the value under the pointer. Keep the pairs in a map. A draw is then one lookup, with `r` itself as the default.

## Writing The Solution

Read the input, call `pickFree`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-random-pick-outside-bl-run]]

The time complexity is O(m log m + q) and the extra space is O(m).

Common mistake: skipping only one resting number above `k` with `if` instead of `while`.

**Do not store the good values; store only the few that need to move.**
