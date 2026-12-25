## Problem

**Find the serial number of a song's tune pattern among all patterns of the same length.**

```text
Input     Output
4         8
1 2 1 3
```

In sample 1 the pattern 1 2 1 3 has seven patterns before it in dictionary order, so its serial is 8.

## Understand The Problem

- Only equality of tunes matters, not their numbers.
- A pattern never skips: a new tune gets the next free number.
- The number of patterns is huge, so the answer is taken modulo a prime.

> **Note:** Rewriting the tunes as a pattern is the first step, not an option.

## Coming Up With The Solution

### Example 1: three lines with a repeated tune

Take the tunes 9 4 9, which are the pattern 1 2 1. At the second line the smaller choice is 1, and after 1 1 there are 2 endings (1 or 2). So two patterns come before, and the serial is 3.

**Why this example?** The raw tunes 9 4 9 look nothing like the pattern, so the rewriting step is visible.

### Brute force

Make all patterns of length n and search. Their number is the Bell number, already more than a billion for n = 15.

### Optimal

Count the patterns before ours. They agree with it up to some position and put a smaller number there. Such a number is at most the count of tunes used so far, so it opens no new tune, and every smaller choice has the same number of endings. That number D(left, used) satisfies D(left, used) = used x D(left-1, used) + D(left-1, used+1), with D(0, used) = 1. Walk from the last line to the first, keeping one row of D.

## Writing The Solution

Read the input, call `patternRank`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tune-pattern-serial-number-son-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: reading the tune numbers as the pattern, or numbering tunes by size.

**When every smaller choice has the same future, multiply instead of listing.**
