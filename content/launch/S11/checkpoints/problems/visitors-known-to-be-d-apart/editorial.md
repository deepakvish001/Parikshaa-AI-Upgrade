## Problem

**After each note, count the pairs of visitors whose gap is forced to be exactly D.**

```text
Input   Output
4 4 5   1
1 2 5   2
3 4 5   4
3 1 5   4
4 2 7
```

Two separate pairs appear first. The third note joins them and makes two more. The last note is false and changes nothing.

## Understand The Problem

- A difference is fixed only between visitors linked by accepted notes.
- A note inside one group is either already known or false: in both cases nothing changes.
- A pair counts in both orders, but only once.

> **Note:** So only notes that join two groups matter.

## Coming Up With The Solution

### Example 1: two small chains

Take `D = 2`, a group with times 0 and 2, and another with times 0 and 1. A note fixes a shift of 2 for the second group, so it becomes 2 and 3. Look up each in the first group: time 2 finds time 0, one new pair. Time 3 finds nothing. Then add 2 and 3.

**Why this example?** It shows that the pairs inside a group are already counted, and only cross pairs are new.

### Brute force

After each note, give times to every group again and test all pairs. That is far too slow.

### Optimal

Keep for each visitor its group and its time inside the group, and for each group a map from time to the number of members. A note that joins two groups fixes the shift of one of them. Always move the smaller group, so each visitor moves at most 16 times. For each moved member with new time t, add the counts of t + D and t − D in the larger group (only one of them when D = 0), and insert the moved members after all lookups. The total never goes down.

## Writing The Solution

Read the input, call `knownPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:visitors-known-to-be-d-apart-run]]

The time complexity is O(m + n log n) expected and the extra space is O(n).

Common mistake: choosing the group to move by the order in the note. A long list of notes then moves a huge group again and again.

**A difference is a fact about one group, so count values per group and merge small into large.**
