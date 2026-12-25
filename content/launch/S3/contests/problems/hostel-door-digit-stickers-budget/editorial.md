## Problem

**For each question, count the rooms that can be labelled and the stickers left over.**

```text
Input   Output
3       4 1
8 7     1 2
100 5   8 1
95 20
```

From room 8 with 7 stickers, rooms 8, 9, 10 and 11 cost 1, 1, 2 and 2, which is 6 in total, and 1 is left.

## Understand The Problem

- A room costs as many stickers as its number has digits.
- The rooms are taken in order, so you cannot skip an expensive one.
- The values go past 32 bits.

> **Note:** With 10^15 stickers you cannot visit the rooms one by one.

## Coming Up With The Solution

### Example 1: crossing from two digits to three

Start at room 97 with 14 stickers. Rooms 97, 98 and 99 cost 2 each, 6 in total, and 8 are left. Rooms 100 and 101 cost 3 each, and 2 are left. Room 102 needs 3, so the answer is 5 rooms and 2 stickers.

**Why this example?** It shows a first group that is only partly there and a change of price.

### Brute force

Label room after room and subtract the digits. This can take about 10^14 steps for one question.

### Optimal

All rooms with `d` digits lie below `10^d`. From the current room, that group has `10^d - room` rooms, and the stickers pay for `s // d` of them. Take the smaller number. If the group was not finished, stop. Else continue from `10^d` with `d + 1` digits. There are at most about 16 groups.

## Writing The Solution

Read the input, call `labelRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-door-digit-stickers-bud-run]]

The time complexity is O(number of digits) for one question and the extra space is O(1).

Common mistake: counting digits with a logarithm in floating point, or treating the first group as complete.

**When many items have the same cost, pay for the whole group at once.**
