## Problem

**Count the complete maps in the signal and the zeros the last one still needs.**

```text
Input           Output
7               2 2
4 0 0 0 9 7 0
```

The first three numbers close one map, the fourth is an empty map, and 9 7 0 leaves the third map open with two places awaited.

## Understand The Problem

- A positive number is a station, and `0` is a missing line.
- A station is followed by its whole left side and then its whole right side.
- Maps follow one another, so a new one starts as soon as the old one is complete.

> **Note:** No tree has to be built. Only the number of open places matters.

## Coming Up With The Solution

### Example 1: one finished map and one open map

Take 6 0 0 8 0. Station 6 opens two places and two zeros fill them, so one map is complete. Station 8 opens two places and one zero fills one of them. The answer is 1 map and 1 more zero.

**Why this example?** It shows the point where one map ends and the next begins without any mark.

### Brute force

Read each map with a recursive function and count how often the input runs out. It works, but a long chain of 100000 stations makes it too deep.

### Optimal

Think of awaited places. A new map awaits 1. A `0` fills a place, so the count falls by one. A station fills a place and opens two, so the count rises by one. Whenever the count is zero, one map is complete and the next number starts another. What is left at the end is the number of zeros needed.

## Writing The Solution

Read the input, call `readMaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:telegraph-branch-maps-back-to-run]]

The time complexity is O(m) and the extra space is O(1).

Common mistake: skipping a `0` that comes when nothing is awaited. That `0` is an empty map and must be counted.

**One counter is enough to find where a preorder record ends.**
