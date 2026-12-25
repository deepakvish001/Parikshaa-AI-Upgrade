## Problem

**Queues change on ranges of stations, minute by minute, and never fall below 0. Count the minutes of a window after which one station's queue is empty.**

```text
Input       Output
4 5 1 3 1   4
2 3 5 0     5
1 3 -4      3
2 4 1
1 3 -4
2 2 -3
3 4 2
2 1 5
1 1 5
2 3 5
```

Station 2 starts with 3 people. Minute 1 lets up to 4 in, so the queue is empty. One person joins in minute 2 and goes in minute 3. After that nobody comes.

## Understand The Problem

- The question names one station and a range of minutes.
- Minutes that do not touch the station still count while its queue is empty.

> **Note:** The history before `s` matters, because it decides how many people wait when the window begins.

## Coming Up With The Solution

### Example 1: running totals without a stop

A queue starts with 2, and the changes are -5, +2, -1, -1. The true queue is 0, 2, 1, 0. The plain totals are -5, -3, -4, -5. The bar is -2. Minute 1 is below it. Minutes 2 and 3 are above the lowest total -5. Minute 4 equals it. So minutes 1 and 4 are the empty ones.

**Why this example?** The last minute shows that an equal low counts too.

### Brute force

Play the station's day for each question. That is 50000 · 40000 = 2 billion minutes.

### Optimal

Walk over the stations and keep a segment tree over the minutes. A minute enters at station `l` with the value `v` and gets the value 0 after station `r`. The queue is empty exactly when the plain total is at most `-a_p` and at most all earlier totals. Each block stores its sum, its lowest total, and the number of such lows in its right half after its left half. To count the lows of a block under a bar, look at the left half. If it never reaches the bar, go right. Otherwise add the stored number and go left. That is one path, so an update costs `log² m`.

## Writing The Solution

Read the input, call `emptyMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:empty-metro-queue-minutes-run]]

The time complexity is O(m log² m + k log² m + n) and the extra space is O(n + m + k).

Common mistake: adding the stored number also when the left half stays above the bar.

**Ask first which axis the question is long on, and put the tree there.**
