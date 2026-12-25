## Problem

**How do you attach book facts to every slip and also count the slips that matched?**

```text
Input           Output
1               2
3 2             11 Fables 12
11 205          12 UNKNOWN -1
12 999          13 Comets 4
13 101
101 Comets 4
205 Fables 12
```

In sample 1 books 205 and 101 are in the catalogue and book 999 is not, so two slips are found and the middle one is filled with `UNKNOWN` and `-1`.

## Understand The Problem

- The catalogue has each book at most once, so a merge never makes extra rows.
- Every slip must appear in the report, even with no match.
- A missing number forces a column to float.

> **Note:** `how="left"` keeps the order of the left table, so no sorting is needed.

## Coming Up With The Solution

### Example 1: a lost catalogue entry

Take slips 1 and 2 for books 7 and 8, and a catalogue with only book 8 on shelf 3. The inner merge has one row, for slip 2, so `found` is 1. The left merge has two rows: slip 1 has a missing title and shelf, slip 2 has its own. Fill the title with `UNKNOWN`, the shelf with `-1`, and change the shelf back to integers.

**Why this example?** it shows both merges giving different row counts from the same tables.

### Brute force

For every slip walk the whole catalogue and remember the match. With thousands of slips and books this is millions of steps written by hand.

### Optimal

`merge` does the lookup for you. The inner merge has exactly one row for each matched slip, so its length is `found`. The left merge is the report: it has every slip, in order. Missing places are filled with `fillna`, and `astype("int64")` removes the decimal point that the missing values brought in.

## Writing The Solution

Read the input, call `fill_slips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + b) and the extra space is O(m + b).

Common mistake: printing the left merge without turning `shelf` back into integers, which shows `4.0` instead of `4`.

**Left merge keeps your table whole; inner merge tells you what matched.**
