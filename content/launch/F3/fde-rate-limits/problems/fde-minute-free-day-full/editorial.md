## Problem

**Say before each call whether both limits have room, and if not, which one stops it and for how long.**

```text
Input
1
{"per_minute": 5, "per_day": 100, "asks": [[36000, 4], [36010, 3], [36020, 1], [36060, 3]]}

Output
[{"go": true}, {"full": "minute", "go": false, "wait": 50}, {"go": true}, {"go": true}]
```

The minute takes 4 texts, refuses 3 more, and still takes 1. Forty seconds later a new minute starts.

## Understand The Problem

- A refused call leaves no trace in either count.
- When both are full, the day is named, because the end of the minute would not help.
- Minutes begin at the same moment in both time zones, since the 19,800 seconds are whole minutes. Days do not.

> **Note:** Keep the time zone in one place. If a customer in another country uses the gate, only that number changes.

## Coming Up With The Solution

### Example 1: the warning at 05:35

The limit is 500 a day. At 01:00 in India 480 texts go out. At 05:35 a call with 30 is refused: in UTC a new day began five minutes ago, in India it is the same day, with room for 20.

**Why this example?** Refusals just after 05:30 are the sign of a day counted in UTC.

### Brute force

Keep every accepted call and add up those of the same minute and day each time. That is right, but the list grows all day.

### Optimal

Keep one count for the minute and one for the day, each with the number of its window. When the number changes, the count starts from 0. Ask the day, then the minute, and only then add `n` to both.

## Writing The Solution

Make one `Gate`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per ask and the extra space is O(1).

Common mistake: Adding to the day's count while the minute may still say no. During a flood the script asks often, and the day is used up by texts that nobody received.

**Check every limit first, then count in all of them or in none.**
