## Problem

**Find the day with the most reviews, and that number.**

```text
Input   Output
3 2     6 2
1 2 4
5 2
```

The six review days are 6, 3, 7, 4, 9 and 6. Sorted, they read 3, 4, 6, 6, 7, 9, so day 6 has two reviews and every other day has one.

## Understand The Problem

- Every word gives one review for every gap, so there are `n · k` reviews in all.
- Two different words can land on the same day.
- On a tie the earliest day is printed.

> **Note:** The calendar can be long, but at most a million days in it have any review.

## Coming Up With The Solution

### Example 1: two words that meet

Take words learned on days 2 and 5, and gaps 4 and 1. The first word returns on days 6 and 3. The second returns on days 9 and 6. Day 6 gets two reviews, so the answer is 6 with 2.

**Why this example?** The two words meet through different gaps, which is the case that matters.

### Brute force

For every review day, walk the whole list and count equal days. With a million reviews this is a thousand billion comparisons.

### Optimal

Only days that get a review can be the answer. Put all of them in one list and sort it. Equal days now stand next to each other. Walk once, keep the length of the current run, and remember the day whose run is strictly the longest so far. Because the list rises, the first day to reach the top length is the earliest one.

## Writing The Solution

Read the input, call `busiestDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:word-app-busiest-review-day-run]]

The time complexity is O(n·k·log(n·k)) and the extra space is O(n·k).

Common mistake: taking the first most common value from a counter. On a tie it returns the day that was added first, which may not be the earliest.

**When the range of keys is huge, work only with the keys that really occur.**
