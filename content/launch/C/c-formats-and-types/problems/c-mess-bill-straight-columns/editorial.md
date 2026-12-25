## Problem

**How do you print a room, a name and an amount so that every column of the mess bill stays straight?**

```text
Input                Output
2                    |1204|Gurpreet  |   -350|
1204 Gurpreet -350   |3071|Meenakshi |     -5|
3071 Meenakshi -5
```

Room 1204 already has 4 digits, so nothing is added. `Gurpreet` has 8 letters and gets 2 spaces after it. `-350` has 4 characters and gets 3 spaces before it.

## Understand The Problem

- Each row is printed on its own, so the widths must be fixed numbers, not the longest value seen.
- The sign counts as one of the 7 characters of the amount.

> **Note:** width is the smallest size of a column; a longer value is never cut.

## Coming Up With The Solution

### Example 1: a short room and a positive amount

Take room 9, name `Tara`, amount 40. The room needs 4 places, so three zeros come first: `0009`. The name needs 10 places and has 4 letters, so six spaces follow. The amount becomes `+40`, which is 3 characters, so four spaces come before it. The line is `|0009|Tara      |    +40|`.

**Why this example?** all three kinds of filling happen in one line.

### Brute force

You could count the digits of each number with a loop and print zeros and spaces one at a time. It works, but it is long, and negative numbers and zero need special care.

### Optimal

`printf` can do the padding itself. Between `%` and the letter come the flags and then the width. `%04d` fills with zeros up to 4 characters. `%-10s` puts the text first and the spaces after it. `%+7d` writes the sign even for positive numbers and then pads on the left up to 7. Put the three formats between bars in one `printf` and end with `\n`.

## Writing The Solution

Read the input, call `print_row`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: typing `+` yourself as ordinary text before `%6d`. The plus then stays at the start of the column while the digits move to the right.

**Flags first, then width, then the letter.**
