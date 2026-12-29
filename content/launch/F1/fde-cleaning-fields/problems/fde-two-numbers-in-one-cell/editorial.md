## Problem

**Turn a phone cell into full international numbers, and leave out whatever cannot be trusted.**

```text
Input
1
{"std": "141", "cells": ["088290-12345", "+91 88290 12345 / 2345678", "Mob. 70140 55555, 0141-2345678"]}

Output
{"phones": [[{"ext": null, "number": "+918829012345"}], [{"ext": null, "number": "+918829012345"}, {"ext": null, "number": "+911412345678"}], [{"ext": null, "number": "+917014055555"}, {"ext": null, "number": "+911412345678"}]]}
```

The mobile is the same in two cells, once with a zero and once with `+91`, and the landline gets its area code or already has it.

## Understand The Problem

- A piece is peeled in a fixed order: extension, country, one zero.
- `+` and `00` are promises: a code follows.
- After peeling, the length alone decides.

> **Note:** Count the pieces you left out and show some of them to the shop. An unread number is a patient without a reminder.

## Coming Up With The Solution

### Example 1: the cell `0091-91234 56789 x3` with `std` 141

The extension is `3`. The digits `00919123456789` begin with `0091`, so four digits go. `9123456789` has ten digits and begins with `9`: the number is `+919123456789`. The second `91` was the patient's own.

**Why this example?** It has two times `91`, and only one of them is the country.

### Brute force

Take the last ten digits as a guess, list the six ways of typing that number, and accept the piece only if it is one of them. It is a good check of the rules.

### Optimal

For each piece cut the extension with one pattern and keep the digits and the `+`. Drop the country code by sign or by length, then one zero, then test for ten digits or for a local number.

## Writing The Solution

Read the input, call `read_phones`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) per cell, c letters and the extra space is O(c).

Common mistake: Using `lstrip("+91")`. It takes a set of letters, so it eats all nines and ones in front.

**Remove a prefix only when the sign or the length proves that it is one.**
