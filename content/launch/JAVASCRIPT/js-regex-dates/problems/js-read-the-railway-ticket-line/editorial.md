## Problem

**How does one function check a ticket line and hand back its five parts by name?**

```text
Input                   Output
3                       12951 B3 41 NDLS BCT
12951 B3-41 NDLS>BCT    INVALID
1295 B3-41 NDLS>BCT     22436 C12 7 BSB NDLS
22436 C12-07 BSB>NDLS
```

The first line fits every part. The second has a train number of 4 digits, so the whole line is rejected. The third is right, and its seat text `07` becomes the number 7.

## Understand The Problem

- The whole line must fit; a ticket hidden inside longer text is wrong.
- Every part has its own allowed length.

> **Note:** a matched group is always a string, even when it holds only digits.

## Coming Up With The Solution

### Example 1: one extra digit

Take `123456 A1-2 AB>CD`. A pattern without `^` can start at the second character and find `23456 A1-2 AB>CD`, which looks fine. With `^` the match must start at the first character, so after five digits it needs a space, finds `6`, and fails. The function returns `null`.

**Why this example?** it shows that the anchors are part of the check.

### Brute force

Split at spaces, then at `-` and `>`, then test each piece with loops. It is fast enough, but it needs many conditions, and one forgotten condition accepts a bad line.

### Optimal

Write the line as one pattern, part after part, with `{5}`, `{1,2}` and `{2,4}` for the lengths. Put `^` at the start and `$` at the end. Name each part with `(?<name>...)`, so `match.groups.seat` reads clearly and does not depend on the order of the brackets. When `match` gives `null`, return `null`; otherwise build the object and convert the seat with `Number`.

## Writing The Solution

Read the input, call `readTicket`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: leaving out `^` or `$`, which accepts any line that merely contains a ticket.

**To validate, anchor both ends; to read, name the groups.**
