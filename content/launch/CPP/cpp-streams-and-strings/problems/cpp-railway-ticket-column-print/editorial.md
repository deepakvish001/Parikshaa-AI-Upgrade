## Problem

**How do you print three columns of fixed width, each with its own side and filling character?**

```text
Input           Output
2               Asha......|0007|****45.50
Asha 7 45.5     Ravi......|0120|**1250.00
Ravi 120 1250   tickets 2
```

`Asha` has four letters, so six dots follow it. Seat `7` gets three zeros in front. The fare becomes `45.50`, five characters, so four stars come before it.

## Understand The Problem

- The width is a smallest width: a longer value is never cut.
- The filling character shows you exactly where the padding went.

> **Note:** the stream remembers some settings and forgets others.

## Coming Up With The Solution

### Example 1: the seat column after the name column

Take a ticket for `Sunita`, seat `31`. For the name we ask for `left`, fill `.`, width `10`, and get `Sunita....`. Now the seat. If we only set width `4`, the stream still has `left` and `.`, and prints `31..`. So before the seat we say `right` and fill `0`, and get `0031`.

**Why this example?** one forgotten setting from the previous column changes the next one.

### Brute force

Convert each value to a string and add filling characters in a loop until it is wide enough. This is correct, but you write the padding three times, and the fare still needs a way to get two decimals.

### Optimal

Tell the stream what you want before each column. `setw` gives the width of the next value only. `setfill` picks the filling character, `left` or `right` picks the side, and `fixed` with `setprecision(2)` gives exactly two digits after the point. All of these except `setw` stay until you change them.

## Writing The Solution

Read the input, call `printTicket`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: using `setprecision(2)` without `fixed`, which keeps two significant digits and prints a fare of `1250` in the form `1.2e+03`.

**Set the width every time, and remember what the stream still remembers.**
