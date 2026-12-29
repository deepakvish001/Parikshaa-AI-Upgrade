## Problem

**Say for every text whether the clock minute had room, and how crowded any 60 seconds became.**

```text
Input                                    Output
1                                        {"rush": 2, "waits": [0, 0, 40, 0]}
{"limit": 2, "times": [3, 10, 20, 65]}
```

The first minute accepts seconds 3 and 10 and refuses 20, which waits 40 seconds. The most accepted texts within 60 seconds are 2.

## Understand The Problem

- A minute belongs to the clock. It does not begin with the clerk's first text.
- Refused texts do not reach the operator, so `rush` leaves them out.
- The wait is never `0` for a refused text: at second 120 it is a whole minute.

> **Note:** This is why a service with a clock minute often has a second, smaller limit for each second.

## Coming Up With The Solution

### Example 1: the evening before polling day

Limit 2, texts at 58, 59, 59, 60, 61. The minute of 58 takes 58 and 59 and refuses the second 59 with a wait of 1. The new minute takes 60 and 61. In the seconds 58 to 61 four texts went out.

**Why this example?** Both complaints are in it: a refusal that looks random and a crowd of twice the limit.

### Brute force

For each text count again all accepted texts of its minute, and for each accepted text count all that follow within 60 seconds. That is right, but 2000 texts give millions of comparisons.

### Optimal

Walk once. `now // 60` names the minute; when it changes, the count starts from 0. Put accepted seconds in a list and move a pointer past those that are 60 or more seconds old. What stands between the pointer and the end is the crowd up to now, and the largest crowd is the rush.

## Writing The Solution

Read the input, call `explain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Starting the 60 seconds at the first text. The clerk's log then shows refusals which the service never made.

**Ask where a minute begins before you explain a limit to anybody.**
