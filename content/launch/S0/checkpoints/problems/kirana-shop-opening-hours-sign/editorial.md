## Problem

**Print the two lines of the shop sign.**

```text
Input   Output
9 21    Open: 9:00 to 21:00
        Hours: 12
```

The shop opens at 9 and closes at 21, so it is open for 12 hours.

## Understand The Problem

- `open_at` is the earlier time.
- `close_at` is the later time.
- Both are whole hours on a 24-hour clock.

> **Note:** The text `:00` is not a number to calculate. It is only printed after each time.

## Coming Up With The Solution

### Example 1: a morning shop

A shop open from 7 to 10 is open for the hours 7 to 8, 8 to 9 and 9 to 10. That is 3 hours, which is 10 - 7. Line 1 reads `Open: 7:00 to 10:00`.

**Why this example?** Three hours are small enough to count by hand and check the subtraction.

### Brute force

You could count the hours one at a time from opening to closing. It is correct, but one subtraction gives the same number.

### Optimal

Print the first line with each time followed at once by `:00`. Then take the opening time away from the closing time and print it after `Hours: `.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:kirana-shop-opening-hours-sign-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: adding 1 to the difference, which counts the clock marks and not the hours.

**Hours between two times are later minus earlier.**
