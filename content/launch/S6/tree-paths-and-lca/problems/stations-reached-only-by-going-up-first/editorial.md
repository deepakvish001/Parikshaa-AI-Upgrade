## Problem

**List the stations k sections from s when the first section goes to the parent of s.**

```text
Input                                 Output
15                                    12 13 14 15
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15
4 5
```

In sample 1 the trolley goes from 4 to 2 and to 1, then down to 3. After 4 sections it is at 6 or 7, and after 5 at 12, 13, 14 or 15. Station 5, a brother branch, is reached much earlier.

## Understand The Problem

- The first move is always upwards.
- No section is used twice, so the trolley never comes back to `s`.
- A station below `s` can therefore never be reached.

> **Note:** If `s` is the junction, there is no parent and the answer is `-1` for every `k`.

## Coming Up With The Solution

### Example 1: a sibling branch

Take `1 2 3 4 5 6 7` with s = 2 and k = 2. Section one leads to 1. Section two leads from 1 to 3; going back to 2 is not allowed. Stations 4 and 5 are two or fewer sections from 2 but lie below it, so they do not count. The answer is 3.

**Why this example?** The usual distance list would hold nothing wrong at first sight, but it must not hold stations under `s`.

### Brute force

Test every station: climb to see that `s` is not above it, then count the sections. About 10^8 steps on a long line.

### Optimal

Build parent and child links. Mark `s` as used before anything else, and put only its parent in the first group, with one section done. Then spread group by group for `k - 1` more rounds. Because `s` is marked, the spread can never enter the closed part. The last group, sorted, is the answer. O(n) plus the sort.

## Writing The Solution

Read the input, call `upFirst`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stations-reached-only-by-going-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: listing everything at distance `k` from `s`, which includes the closed line below.

**To forbid one direction, mark the door to it before you start.**
