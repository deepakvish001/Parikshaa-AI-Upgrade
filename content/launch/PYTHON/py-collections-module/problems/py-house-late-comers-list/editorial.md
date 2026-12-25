## Problem

**Which names have the highest counts, when a tie at place `k` brings all of them in?**

```text
Input                           Output
2                               neha 2
neha ravi neha aman ravi zoya   ravi 2
```

Neha and Ravi both have two entries and fill the two places. Neha stands first because her first entry is earlier.

## Understand The Problem

- A name appears once for every late entry.
- The order among equal counts is decided by the first entry, not by the alphabet.
- The notice can be longer than `k`.

> **Note:** `k` is a number of places, but the last place can be shared.

## Coming Up With The Solution

### Example 1: three share the second place

Let `k = 2` and the entries be `uma dev dev sam uma lia dev`. The counts are uma 2, dev 3, sam 1, lia 1. Ordered by count: dev 3, uma 2, sam 1, lia 1. The second pair has count 2, so only counts of at least 2 stay: dev and uma. With `k = 3` the third count is 1, and sam and lia both come in.

**Why this example?** the cut is made by a count, not by a position, so tied names are treated alike.

### Brute force

Count in a dictionary, then search for the largest remaining count again and again. With thousands of different names each search walks all of them, so it is quadratic.

### Optimal

`Counter(names)` counts everything in one pass. `most_common()` without an argument returns all pairs sorted by count, and pairs with equal counts keep the order in which they were first seen. If there are at most `k` pairs, return them all. Otherwise read the count of pair number `k` and keep every pair with at least that count.

## Writing The Solution

Read the input, call `late_list`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + d log d) and the extra space is O(d).

Common mistake: using `most_common(k)`, which returns exactly `k` pairs and silently drops the others that have the same count.

**For fair top lists, cut by the k-th value, not at the k-th position.**
