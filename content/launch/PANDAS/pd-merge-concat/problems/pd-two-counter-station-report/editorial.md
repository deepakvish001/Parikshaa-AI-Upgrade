## Problem

**Which bookings cannot be placed in a zone, and how much moved between each pair of zones?**

```text
Input          Output
1              1
3 2 2          N 2
pnbe east      2
jp west        north west 2 17
pnbe north     west west 1 3
1 pnbe jp 10
2 jp xyz 5
1 pnbe jp 7
2 jp jp 3
```

pnbe belongs to north by its last row. North's booking 2 is rejected. The two bookings numbered 1 both go from north to west, with weight 10 + 7.

## Understand The Problem

- The register can hold several rows for a code; only the last counts.
- The two counters may reuse a booking number.
- Both ends of a booking must be found.

> **Note:** a merge with an uncleaned register gives one booking two rows.

## Coming Up With The Solution

### Example 1: a station that moved

The register says `ab east` and later `ab west`. A booking from `ab` to `ab` must count once, as west to west. Without cleaning, `src` matches two rows and `dst` matches two rows, so the one booking becomes four lines.

**Why this example?** every duplicate in the lookup table multiplies the facts, once per lookup.

### Brute force

Build a dictionary from the register, later rows overwriting earlier ones, then walk through both counters and add up in another dictionary. It is a fine plain answer; in pandas the same work is done with tables.

### Optimal

Keep the last row of each code. Concatenate the counters with a column saying N or S and a fresh index. Rename the register columns once for `src` and once for `dst`, and left merge twice, which keeps the order of the bookings. A missing zone marks a rejected booking. Group the rest by both zones; `groupby` sorts the pairs.

## Writing The Solution

Read the input, call `zone_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((s + a + b) log(s + a + b)) and the extra space is O(s + a + b).

Common mistake: using an inner merge, which hides the unknown codes, or `drop_duplicates` without `keep="last"`.

**Clean the lookup table first, then join, then count.**
