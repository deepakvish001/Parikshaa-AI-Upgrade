## Problem

**Shorten the log in place so that each run becomes its letter and length, and return the new length.**

```text
Input          Output
ddddsFFFssss   7
               d4sF3s4
```

The runs are `dddd`, `s`, `FFF` and `ssss`. They turn into `d4`, `s`, `F3` and `s4`, which joined is `d4sF3s4` of length 7.

## Understand The Problem

- The input string is the array `chars`, one letter in each place.
- Only the first `length` places of the array count after your function returns.
- A count of 1 is never written.

> **Note:** Constant extra memory means you cannot build a second array as long as the log.

## Coming Up With The Solution

### Example 1: a long run and a pair

Take `aaaaaaaaaaabb`, which is eleven `a` and two `b`. The reader jumps to place 11. The writer puts `a`, `1`, `1` in places 0 to 2. The next run is `bb`, so it puts `b`, `2`. The answer is `a11b2` with length 5.

**Why this example?** It has a length with two digits and a run that follows it, the two places where code usually breaks.

### Brute force

Cut the log into runs and glue the letters and lengths into a new string. It takes O(n) time but also O(n) extra memory, which the task does not allow.

### Optimal

Keep `read` at the start of a run and move `end` while the letter stays the same. The run length is `end - read`. Put the letter at `write`, then each digit of the length if it is more than 1, and set `read = end`. A run of length `k` uses at most `k` places, so `write` never passes unread letters. Each letter is read once.

## Writing The Solution

Read the input, call `squash`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-squash-scorer-ball-log-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: writing the length as one character. It works for 9 and breaks at 10.

**One index reads groups and one index writes answers, and the writer stays behind.**
