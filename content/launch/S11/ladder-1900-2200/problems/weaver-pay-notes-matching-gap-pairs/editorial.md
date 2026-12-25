## Problem

**After every note, count the pairs of weavers whose wage difference is proven to be exactly `k`.**

```text
Input    Output
4 5 2    1
1 2 2    2
3 4 2    4
2 3 0    -1
1 3 5    4
4 1 -4
```

Notes one and two make two groups with one matching pair each. The third note joins them with weavers 2 and 3 equal, and two new cross pairs appear: 4 in all.

## Understand The Problem

- A note fixes one difference; a chain of notes fixes many more.
- Weavers in different groups have no known difference.
- A pair is counted once, in either direction.

> **Note:** A contradiction is possible only when both weavers are already in one group.

## Coming Up With The Solution

### Example 1: two small groups and one link

With k = 1, note "2 earns 1 more than 1" gives 1 pair. Note "4 earns 1 more than 3" gives 2 pairs. Now "3 earns the same as 1": wages are 0, 1, 0, 1. The matching pairs are (1,2), (1,4), (3,2) and (3,4), so the answer is 4.

**Why this example?** Joining groups creates pairs across the two sides, often more than one for a single note.

### Brute force

After each note, walk all accepted notes again and test every pair. That is about 10^15 steps at the limits.

### Optimal

Give every weaver a group and a wage offset inside it. When a note joins two groups, the offset of one whole group moves by one fixed shift. Move the smaller group. For each of its weavers, add the counts of `value - k` and `value + k` in the bigger group's map (only one look-up when k is 0). Only after all look-ups, insert the moved values. A weaver moves only into a group at least twice as large, so it moves O(log n) times.

## Writing The Solution

Read the input, call `gapPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:weaver-pay-notes-matching-gap-run]]

The time complexity is O((n log n + q) log n) and the extra space is O(n log n).

Common mistake: counting and inserting in one loop, which counts pairs inside the moved group a second time.

**Count cross pairs by looking up the smaller side in the bigger side, and keep the total in 64 bits.**
