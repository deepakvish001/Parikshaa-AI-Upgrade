## Problem

**Find the one order of day and month that fits a whole sheet, or say that nothing decides.**

```text
Input
1
{"sent_on": "2026-07-10", "cells": ["03/04/2026", null, "17/4/2026", "5/6/2026"]}

Output
{"dates": ["2026-04-03", null, "2026-04-17", "2026-06-05"], "order": "day first"}
```

`17/4/2026` rules out month first, and with that the unclear cells are clear too.

## Understand The Problem

- The order belongs to the sheet, so one telling cell decides for all.
- Two things rule an order out: a date that does not exist, and a date after `sent_on`.
- To ask is a right answer. A guess is not.

> **Note:** Send the yard one unclear cell and ask what day it was. That is quicker for them than a question about formats.

## Coming Up With The Solution

### Example 1: a wedding hall's booking list

Sent on 5 March 2026: `2/3/2026` and `4/1/2026`. Day first gives 2 March and 4 January, both fine. Month first gives 3 February and 1 April, which is too late. So it is day first.

**Why this example?** No number is above 12, and still the sheet can be read.

### Brute force

Write a list of all days up to the sending day in both styles, and look every cell up. It needs thousands of entries to read a few cells.

### Optimal

Read the column twice, once in each order. Stop a reading at the first date that is impossible. Two readings that both survive are compared: equal lists are fine, different ones go back to the yard.

## Writing The Solution

Read the input, call `read_column`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Letting the date library guess for every cell. It reads `17/4` one way and `3/4` the other, in the same sheet, and nobody notices.

**Judge the whole column, and use what you know about the day it was sent.**
