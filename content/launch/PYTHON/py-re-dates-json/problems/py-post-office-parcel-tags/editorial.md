## Problem

**How do you read the three parts of a tag that must stand at the start of a label?**

```text
Input               Output
3                   KP 42 7
KP-0042/7 fragile   NO
to KP-0042/7        AB 1200 15
AB-1200/15          good=2
```

Labels 1 and 3 start with a full tag, so their parts are printed. Label 2 starts with `to`, so it prints `NO`, and the count of good labels is 2.

## Understand The Problem

- The tag must start at the first character.
- After the bag comes a space or nothing.

> **Note:** the free note may hold anything, even another tag.

## Coming Up With The Solution

### Example 1: a tag that runs on

Take `RT-0150/42 parcel`. `re.match` starts at position 0: two capitals `RT`, a dash, the digits `0150`, a slash, the digits `42`. The next character is a space, so the check passes. The groups are `RT`, `0150` and `42`, and `int` turns the last two into 150 and 42. With `RT-0150/421` the bag takes `42`, then sees `1` instead of a space, and the match fails.

**Why this example?** it shows why the pattern must also look at what comes next.

### Brute force

Cut the first word, split it at `/`, and check the length, the dash, the capitals and each digit by hand. It is just as fast, but it is many lines, and each one is a chance to forget a case.

### Optimal

A regular expression writes the shape once. Round brackets mark the parts you want, and `m.group(1)` reads the first one. `re.match` looks only at the start. The lookahead `(?= |$)` asks for a space or the end without taking it. When nothing fits, the result is `None`, so test it before calling `group`.

## Writing The Solution

Read the input, call `read_tag`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: using `re.search`, which happily finds a tag in the middle of a label.

**`match` fixes the start; the end is your job.**
