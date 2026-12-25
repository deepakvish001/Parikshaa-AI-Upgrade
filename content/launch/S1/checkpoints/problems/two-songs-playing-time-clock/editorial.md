## Problem

**Add two song lengths and print the total as minutes and seconds.**

```text
Input     Output
200 165   6:05
```

The songs are 200 and 165 seconds, so the total is 365. 365 divided by 60 is 6 with 5 left over, so the player shows `6:05`.

## Understand The Problem

- `a` and `b` are the two song lengths in seconds.
- The output is one piece of text with a colon in the middle.
- The seconds part is always between `00` and `59`.

> **Note:** The colon and the two digits are part of the answer, so the format has to be exact.

## Coming Up With The Solution

### Example 1: a short pair of songs

Take songs of 75 and 52 seconds. The total is 127. One minute is 60 seconds, so 127 holds 2 full minutes, which use 120 seconds. 7 seconds are left. The answer is `2:07`, with a zero before the 7.

**Why this example?** The seconds left are a single digit, so the zero is needed.

### Brute force

Count the seconds one at a time and go to the next minute after every 60. It works for these small songs, but it does many steps for something two operations can give.

### Optimal

Add the two lengths. Integer division by 60 gives the number of full minutes. The remainder, `total % 60`, gives the seconds that do not fill a minute. Print the minutes, a colon, and the seconds. When the seconds are below 10, print a zero first.

## Writing The Solution

Read the input, call `playTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-songs-playing-time-clock-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: printing `6:5` instead of `6:05`. It looks like a small thing, but it reads as a different time and the answer is marked wrong.

**Division gives the big unit and remainder gives what is left.**
