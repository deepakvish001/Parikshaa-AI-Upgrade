## Problem

**Split the guests into tables of at most s so that the sum of likings inside tables is largest.**

```text
Input    Output
3 2      6
0 4 6
4 0 -3
6 -3 0
```

Only one pair can share a table with s = 2, and the pair worth 6 is the best.

## Understand The Problem

- Only guests at the same table count.
- A table may hold one guest.
- Likings can be negative.

> **Note:** With at most 14 guests, every set of guests can be listed.

## Coming Up With The Solution

### Example 1: the best pair is a trap

With s = 2, let guests 1 and 2 give 9, guests 1 and 3 give 7, and guests 2 and 4 give 7. Taking 9 leaves only 0, but the two sevens give 14.

**Why this example?** It shows why joining the best pair first is not safe.

### Brute force

Build every seating. For 14 guests there are about 190 million of them.

### Optimal

First compute the happiness of each set as one table. Then let `best[mask]` be the most for the guests in `mask`. The lowest guest of the mask sits at some table. Try each subset that holds this guest and has at most `s` people, and add the best of the remaining guests. All pairs of mask and subset together are about 3^14.

## Writing The Solution

Read the input, call `happiestSeating`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wedding-tables-most-happiness-run]]

The time complexity is O(3^n) and the extra space is O(2^n).

Common mistake: trying every subset without fixing one guest. It repeats the same seating many times.

**To split a small set into groups, always place the lowest item first.**
