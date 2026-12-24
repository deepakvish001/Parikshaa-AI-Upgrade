## Problem

**Choose as many matches as possible so that each next one starts at least `g` minutes after the last one ends.**

```text
Input   Output
4 10    2
0 30
35 60
40 55
50 90
```

Taking the match that ends at 30 frees her from minute 40. The match 40 to 55 is next by end time and fits. The others start before minute 65, so the best is 2.

## Understand The Problem

- Each match is a fixed time block; she cannot leave early.
- Travel takes `g` minutes between any two grounds.
- Starting exactly at `end + g` is allowed.

> **Note:** The first match needs no travel before it.

## Coming Up With The Solution

### Example 1: a long match against short ones

Take `g = 1` and matches 0 to 9, 1 to 3, 5 to 7. By end time the order is 1 to 3, 5 to 7, 0 to 9. She takes the first and is free from 4, takes the second and is free from 8, and skips the third. The answer is 2.

**Why this example?** The match that starts first is the worst choice here.

### Brute force

Sort by start and, for every match, look at every earlier one to find the longest chain that leads to it. For 50000 matches that is over a billion checks.

### Optimal

Among all matches she could take first, pick the one that ends earliest. Any plan that begins with another match can swap it for this one and lose nothing, because everything later still fits. After choosing it, the same question repeats for the matches that start at `end + g` or later. So sort by end once and scan.

## Writing The Solution

Read the input, call `mostMatches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:school-photographer-ground-hop-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting by start time, or by length. Both can spend the day on one match.

**When every item counts the same, finish early to fit more.**
