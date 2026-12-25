## Problem

**Turn a song's length in minutes and seconds into seconds and show both in one line.**

```text
Input   Output
3 35    3 min 35 sec = 215 sec
```

The song is 3 minutes and 35 seconds. Three minutes are 180 seconds. Adding 35 gives 215, so the line ends with 215 sec.

## Understand The Problem

- The first number is the minutes, the second the seconds.
- The seconds are below 60.
- The line repeats the two input numbers and adds the total.

> **Note:** The words `min` and `sec` are in small letters, and there are spaces around the `=` sign.

## Coming Up With The Solution

### Example 1: a short jingle

Say the input is `2 10`. Two minutes are 120 seconds. Adding the 10 extra seconds gives 130. So the line is `2 min 10 sec = 130 sec`.

**Why this example?** The seconds are not zero, so leaving them out gives a different and wrong total.

### Brute force

Add 60 to the total once for each minute and then add the seconds. There are at most 20 minutes, so this is fast, but one multiplication says the same thing.

### Optimal

A minute always has 60 seconds. So compute `m * 60 + s` and keep it in a variable. Then print one line made of the two input numbers, the words and the total. Check each space: there is one between a number and its word, and one on each side of the equals sign.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:song-length-in-seconds-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: using 100 in place of 60, because clocks do not count like money. Also check the spaces around `=`.

**Change everything to one unit before you add.**
