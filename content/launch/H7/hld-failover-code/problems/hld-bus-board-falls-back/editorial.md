## Problem

**Always show a number for the next bus, from the best source there is, with a mark that says which one it was.**

```text
Input               Output
9                   mandi 7 fresh 1
10 60 20            mandi 7 fresh 0
mandi=15 thana=12   mandi 7 stale 1
0 mandi 7           thana 12 default 0
10 mandi 6          thana 5 fresh 1
11 mandi x          mandi 7 stale 1
15 thana 4          mandi 15 default 0
31 thana 5
60 mandi x
61 mandi 3
```

`mandi` is asked at 0 and the copy serves until 10. The call at 11 fails, so the old copy is shown until second 60 and the timetable after that.

## Understand The Problem

- The board has something to show in every case, because the last step cannot fail.
- The mark is part of the answer. The board can write "about" beside a number that is not fresh.
- The pause belongs to the service, not to a stop: when it is ill, it is ill for everyone.

> **Note:** A copy may be old for the first step and still good enough for the third.

## Coming Up With The Solution

### Example 1: two failures and a growing copy

Take `fresh` 2, `stale` 6, `pause` 3. The copy says 9, taken at 0. At 4 the call fails: 9, `stale`. At 6 the pause holds and the copy is 6 seconds old: 9, `stale`, no call. At 7 the call is made again and fails; the copy is now 7 seconds old, so the timetable speaks.

**Why this example?** The copy got older although it was shown twice. That is what brings the board to the last step at the right time.

### Brute force

Keep a list of all calls and search it for each look. With 3000 looks the list is read up to 3000 times.

### Optimal

Keep one pair for each stop, the minutes and the second they were taken, and one number for the whole board, the second of the last failure. Then write the steps in their order. Only the line after a good call may write a copy, and only the line after a bad call may write the failure.

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per look and the extra space is O(stops).

Common mistake: Saving what you return. It looks tidy to pass every answer through the same "save" line, but then an old number gets a new date and a guess turns into a fact.

**Falling back is honest only when each step says its name and leaves the copy as old as it is.**
