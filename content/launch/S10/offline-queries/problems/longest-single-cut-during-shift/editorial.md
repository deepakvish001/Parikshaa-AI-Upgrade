## Problem

**For each shift, find the most minutes a single cut shares with it.**

```text
Input   Output
3 3     4
2 9     0
10 12   7
14 19
5 13
12 14
1 30
```

For 5..13 the cut 2..9 shares 9 - 5 = 4 and 10..12 shares 2. For 12..14 nothing has positive length. For 1..30 all cuts are inside and the longest has 7.

## Understand The Problem

- Only one cut counts.
- Touching ends share nothing.
- A cut can cover the whole shift.

> **Note:** The formula `min(e, r) - max(s, l)` is simple once we know which of `s, l` and which of `e, r` wins.

## Coming Up With The Solution

### Example 1: three positions of a cut

Take shift 10..30 and cuts 4..16, 18..25 and 27..40. The first starts before 10, so it gives 16 - 10 = 6. The last ends after 30, so it gives 30 - 27 = 3. The middle one is inside and gives 7. The answer is 7.

**Why this example?** Each cut falls in a different case, and the inside one wins.

### Brute force

Try every cut for every shift: 900 million steps.

### Optimal

Among cuts with s <= l, the shared time is min(e, r) - l, so only the largest e matters: a prefix maximum over starts. Among cuts with e >= r it is r - max(s, l), so only the smallest s matters: a suffix minimum over ends. Every other cut lies inside, and its share is its length. Sweep shifts by l from large to small, insert cuts with s >= l into a max Fenwick tree at their end, and query ends up to r.

## Writing The Solution

Read the input, call `worstCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-single-cut-during-shif-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: assuming the latest starting cut before l reaches furthest.

**Split an overlap by which ends are inside.**
