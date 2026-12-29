## Problem

**Find the stretches in which the gateway wrote nothing for too long.**

```text
Input
1
{"stamps": ["09:15:00", "09:15:20", "09:15:50", "09:19:10", "09:19:10", "09:19:30"], "opens": "09:15:00", "closes": "09:20:00", "quiet": 45}

Output
[{"from": "09:15:50", "seconds": 200, "to": "09:19:10"}]
```

The only long stretch lies between 09:15:50 and 09:19:10, that is 200 seconds with a limit of 45.

## Understand The Problem

- Stretches are measured between neighbours, so equal times give a stretch of 0.
- The opening and the closing are ends of a stretch too.
- Exactly `quiet` seconds are still healthy.

> **Note:** With the quiet times in your hand you ask better questions: did a backup run then, did the network stop, did the other logs go silent in the same minute?

## Coming Up With The Solution

### Example 1: a gateway that dies at lunch

Opens 10:00:00, closes 10:05:00, limit 60. Lines at 10:00:30 and 10:01:20. The stretches are 30, 50 and 220 seconds. Only the last one, up to the closing, is too long.

**Why this example?** The biggest silence is often the one after the last line, and no pair of lines shows it.

### Brute force

Go through the day second by second and count how long nothing came. Right, but a trading day has 22,500 seconds even if the log has ten lines.

### Optimal

Keep the lines between opening and closing. Put the opening in front and the closing at the end. Then one walk over neighbour pairs is enough: change both times to seconds, subtract, and keep the pair if the difference is above the limit. Times written `HH:MM:SS` compare correctly as strings, because every part has two digits.

## Writing The Solution

Read the input, call `quiet_times`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Comparing only line with line. A gateway that stopped for good has no line after the silence, so the worst case of all is missed.

**When a log says nothing, that is what it says.**
