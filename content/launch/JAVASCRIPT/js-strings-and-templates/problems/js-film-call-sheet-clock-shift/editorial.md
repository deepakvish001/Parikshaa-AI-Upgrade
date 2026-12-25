## Problem

**Move every `HH:MM` in a note by `d` minutes and keep all other characters.**

```text
Input                           Output
2                               lights 07:15, shot (07:50)
45 lights 06:30, shot (07:05)   pack 23:55
-10 pack 00:05
```

`06:30` plus 45 minutes is `07:15` and `07:05` plus 45 is `07:50`. In the second note `00:05` minus 10 minutes goes back over midnight to `23:55`.

## Understand The Problem

- Only the five-character times change; brackets, words and other numbers stay.
- The result wraps around a day of 1440 minutes.
- Both parts of a time always have two digits.

> **Note:** `replace` returns a new string; the note you passed in is unchanged.

## Coming Up With The Solution

### Example 1: going back over midnight

Take `03:10` with `d = -200`. In minutes it is 190, and 190 - 200 is -10. In JavaScript `-10 % 1440` is still -10, so add 1440 and take the remainder again: 1430. That is 23 hours and 50 minutes, written `23:50`.

**Why this example?** it is the case where the plain remainder is not enough.

### Brute force

Move along the note, test whether the next five characters are digit, digit, colon, digit, digit, and either convert them or copy one character. It is correct but long.

### Optimal

The pattern `(\d\d):(\d\d)` with `g` finds every time and hands the two groups to a function. Compute `h * 60 + m + d`, bring it into the range 0 to 1439 with a double remainder, then split it into hours and minutes and pad each with `padStart`.

## Writing The Solution

Read the input, call `shiftTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * L) and the extra space is O(L).

Common mistake: forgetting that `%` keeps the sign of the left number, or printing `7:5` without the zeros.

**Change the text to a number, do the maths, and format it back.**
