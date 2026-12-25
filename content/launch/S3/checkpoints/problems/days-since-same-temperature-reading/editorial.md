## Problem

**For every day, find how many days ago the same reading appeared last.**

```text
Input               Output
6                   -1 -1 2 1 -1 4
31 28 31 31 25 28
```

Readings 31 28 31 31 25 28 give -1, -1, then 2 and 1 for the later 31s, -1 for 25 and 4 for the last 28.

## Understand The Problem

- Only the latest earlier day matters.
- Readings can be negative or very large.
- There is one answer for every day.

> **Note:** The readings reach 10^9, so an array indexed by the reading is not possible. A map is.

## Coming Up With The Solution

### Example 1: two readings that take turns

Take 2 7 2 7 7. The map is empty at first. Day 3 finds 2 on day 1: answer 2. Day 4 finds 7 on day 2: answer 2. Day 5 finds 7 on day 4: answer 1.

**Why this example?** The last answer shows that the map must be updated every time.

### Brute force

Walk back from each day. When all readings differ, 80000 days need over 3 billion comparisons.

### Optimal

Keep `last[reading]`. For day `i`, answer `i - last[temp[i]]` if it exists, else -1. Then set `last[temp[i]] = i`.

## Writing The Solution

Read the input, call `daysSince`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:days-since-same-temperature-re-run]]

The time complexity is O(n) on average and the extra space is O(n).

Common mistake: updating the map before reading it, which makes every gap 0.

**"Where did I last see this?" is a map from value to position.**
