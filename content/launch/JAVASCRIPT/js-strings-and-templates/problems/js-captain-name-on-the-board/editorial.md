## Problem

**How do you get a changed copy of a name while the original stays as typed?**

```text
Input   Output
2       Rohit (c) | rohit
rohit   Meena (c) | meena
meena
```

`rohit` gives the new string `Rohit (c)`, and the variable `name` still holds `rohit`, which is printed after the bar.

## Understand The Problem

- The returned string is a new value; the program prints the old one next to it.
- Only the character at position 0 changes its case.

> **Note:** in a plain script, writing to a position of a string gives no error and does nothing.

## Coming Up With The Solution

### Example 1: a new captain

Take `sunil`. The first character `name[0]` is `s`, and `toUpperCase()` gives the new string `S`. `name.slice(1)` gives `unil`. Joined with ` (c)` the result is `Sunil (c)`. The variable `name` was only read, so it is still `sunil`.

**Why this example?** every step made a new string and none of them touched the old one.

### Brute force

Loop over the positions and add each character to an empty result, upper casing it when the position is 0. It works and costs one step for every character, but it is long for so small a job.

### Optimal

A string is a value that cannot be edited. So you cut it into the part to change and the part to keep, change the first part with `toUpperCase()`, and join the pieces with `+`. The cost is the length of the name.

## Writing The Solution

Read the input, call `captainName`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(total length).

Common mistake: writing `name[0] = name[0].toUpperCase()` and returning `name`; the assignment is ignored and the name comes back unchanged.

**String methods never edit; they hand you a new string, so use what they return.**
