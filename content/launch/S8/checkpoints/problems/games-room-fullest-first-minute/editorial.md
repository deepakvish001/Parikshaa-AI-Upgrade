## Problem

**Find the largest number of students inside at once and the first minute when it happens.**

```text
Input   Output
3       2 2
1 5
2 6
5 8
```

The second student enters at minute 2 while the first is inside. The third enters at minute 5, just as the first leaves. So the largest number is 2, first reached at minute 2.

## Understand The Problem

- A visit covers the minutes from `in` to just before `out`.
- The first output is a number of students, the second is a minute.
- The visits can be given in any order.

> **Note:** The count rises only when a student enters, so the answer minute is always one of the entry minutes.

## Coming Up With The Solution

### Example 1: a hand-over at the door

Take visits 3 to 7 and 7 to 9, and a third from 4 to 8. At minute 3 one is inside, at minute 4 two, at minute 7 one leaves and one enters, so still two. The answer is 2 at minute 4.

**Why this example?** It checks that the leaving and entering at minute 7 do not make three.

### Brute force

For each entry minute, count the visits that cover it. With 50000 visits or more this is billions of checks.

### Optimal

Turn each visit into two events. Sort them by minute, and put the -1 events first when minutes are equal, so a leaving student is removed before the next is added. Walk the events while keeping the count, and remember the count and minute only when the count is strictly larger than the best.

## Writing The Solution

Read the input, call `fullest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:games-room-fullest-first-minut-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding the entry before removing the leaving at the same minute.

**Sort the moments where the count changes, and sweep.**
