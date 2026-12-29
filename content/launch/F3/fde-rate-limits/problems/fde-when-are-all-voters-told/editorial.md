## Problem

**From the limits alone, name the day and the minute in which the last voter is told.**

```text
Input
1
{"voters": 80000, "per_call": 100, "per_minute": 40, "per_day": 500, "opens": 540, "closes": 1260, "start": 600}

Output
{"calls": 800, "clock": "09:07", "day": 2}
```

800 calls, of which 500 fit into day 1. The other 300 need eight minutes on day 2, and the eighth minute is 09:07.

## Understand The Problem

- Two limits hold for each day: `per_day` itself, and the open minutes times `per_minute`.
- Day 1 is special, because only the minutes from `start` on are left.
- `clock` is the minute **in** which the last call goes, not the minute after it.

> **Note:** In real life add time for refused calls and for wrong numbers, and tell the officer the day with that reserve.

## Coming Up With The Solution

### Example 1: a small town

25 calls, 10 a minute, at most 50 a day, open from 09:00 to 18:00, started at 17:58. Two minutes are left on day 1, so 20 calls go. The other 5 all go at 09:00 on day 2.

**Why this example?** The first day ends by its hours here, not by its limit.

### Brute force

Let a clock run minute by minute. This is easy to trust, but a long plan has millions of minutes.

### Optimal

Round the calls up. For each day work out its room, the smaller of the two limits. While more calls are left than the room, take the room away and go to the next morning. In the last day call number `left` goes in minute `(left - 1) // per_minute` after the first one.

## Writing The Solution

Read the input, call `last_call`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(days) per case and the extra space is O(1).

Common mistake: Dividing `left` instead of `left - 1`. With 300 calls at 100 a minute that gives a fourth minute in which nothing is sent.

**Give the customer a date worked out from the slowest limit, not a feeling.**
