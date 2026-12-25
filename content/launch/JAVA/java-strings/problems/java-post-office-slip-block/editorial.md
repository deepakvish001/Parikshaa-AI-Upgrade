## Problem

**How do you return a fixed multi-line slip exactly, with four values filled in?**

```text
Input             Output
1                 9
Ravi Pune 12000   151
                  "SPEED".POST
                  ..To:...Ravi......|
                  ..City:.Pune

                  ..Weight:.12000.g
                  ..Charge:.Rs.380.00
                  ..Sign:....
                  Keep.this.slip.safe.till.the.parcel.is.delivered.
                  ---
                  END
```

Ravi is padded to `10` places, the weight `12000` already has five digits, and `38000` paise print as `380.00`. The length counts every space and newline.

## Understand The Problem

- The indentation you see in the statement is part of the text.
- The four spaces after `Sign:` and the last newline are part of it too.

> **Note:** the length line catches what the eye cannot see.

## Coming Up With The Solution

### Example 1: a light parcel

Take `Om`, `Puri`, 40 grams. `Om` is followed by eight spaces and the bar. The weight shows as `00040`. The charge is `2000 + 120 = 2120` paise, so `21.20`. The empty line stays empty, and the text ends with `---` and a newline.

**Why this example?** it shows padding, zero filling and two decimals on small numbers.

### Brute force

Write nine string literals joined with `+` and `\n`. It works, but the shape of the slip is hard to see and the quotes around `SPEED` need backslashes.

### Optimal

A text block starts with `"""` and a new line. Java strips the indentation shared by the content lines and the closing quotes, so put the closing quotes at the left edge of the content, on their own line. Quotes inside need no backslash. End the `Sign:` line with `\s` after three spaces. A `\` at the end of a line joins it with the next, so the long sentence can be split in the source. Then format the four values.

## Writing The Solution

Read the input, call `slip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * L) and the extra space is O(L).

Common mistake: typing spaces at the end of a line and trusting them to stay; the compiler drops them.

**In a text block, what you see at the edges is not always what you get.**
