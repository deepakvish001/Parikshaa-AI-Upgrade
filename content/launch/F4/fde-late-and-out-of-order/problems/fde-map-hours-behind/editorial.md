## Problem

**Say after how many minutes the queue is empty for the first time, or that it never is.**

```text
Input
1
{"waiting": 900, "arriving": [40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40], "workers": 2, "each": 35, "start": 0}

Output
30
```

Two workers handle 70 a minute while 40 come in. Only 30 a minute are left for the old messages, so 900 of them take 30 minutes, not 13.

## Understand The Problem

- What counts is the spare speed: `workers * each` minus what arrives in that hour.
- The spare speed may be below zero by day. Then the queue grows, though everyone works.
- The last minute may be only half used, so round up inside the last hour.

> **Note:** Tell the customer a time of day and not a number of messages. And offer the choice: "with two workers more it is right by 9 in the morning".

## Coming Up With The Solution

### Example 1: plates in a hostel kitchen after a feast

100 plates wait, one person washes 10 a minute. For the next hour 8 more come every minute: 2 a minute are spare, 100 / 2 = 50, so all is clean after 50 minutes. With 9 a minute the hour takes away only 60, 40 are left, and the next hour decides.

**Why this example?** It shows how a small change in the arrivals nearly doubles the time.

### Brute force

Go hour by hour, adding what comes and taking what is handled. The hour in which the queue would fall to zero gives the minute. It is a good answer for a few days. With one message to spare a minute it can walk for years.

### Optimal

All days are alike, so work out one: its total change and its lowest point. If the first day does not reach zero and the change is not negative, the answer is never. Otherwise jump over the full days that are still too long, and walk through one last day.

## Writing The Solution

Read the input, call `minutes_until_empty`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per case: two walks over 24 hours and the extra space is O(1).

Common mistake: Dividing by the average speed. It says "never" on days with a quiet night that would empty the queue, and "this evening" when the evening only makes it longer.

**A queue shrinks only by the speed that is spare, and that depends on the hour.**
