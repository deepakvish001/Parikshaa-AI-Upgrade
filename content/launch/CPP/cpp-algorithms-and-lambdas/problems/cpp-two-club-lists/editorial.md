## Problem

**How do you compare two sheets with repeated numbers in four ways?**

```text
Input     Output
4 3       5 28
5 2 5 9   2 7
5 7 2     2 14
          3 21
```

Roll 5 is twice on the drama sheet and once on the music sheet: `either` has it twice, `both` once, `onlyDrama` once and `unmatched` once.

## Understand The Problem

- A repeat is a real entry, one for each slot.
- The sheets arrive unsorted.
- Only the length and the sum of each list are printed.

> **Note:** the four rules are about counts, not about presence.

## Coming Up With The Solution

### Example 1: more copies on the second sheet

Take drama 3 8 and music 8 8 3 8. Sorted they are 3 8 and 3 8 8 8. Number 8 has `x = 1` and `y = 3`: `either` gets three 8s, `both` one, `onlyDrama` none and `unmatched` two. Number 3 is on both once, so it is only in `either` and `both`.

**Why this example?** the second sheet has more copies, where "only drama" and "unmatched" differ.

### Brute force

Count each number on both sheets with a map and apply the rules. It works, but you write the rules yourself. Searching the other sheet for every entry is quadratic and too slow for 60000 entries.

### Optimal

The set algorithms walk two sorted ranges side by side, so sort both sheets first. `set_union`, `set_intersection`, `set_difference` and `set_symmetric_difference` treat repeats just as the four rules say. Each writes to an output iterator; `back_inserter` makes the vector grow. After sorting, every call is one linear pass.

## Writing The Solution

Read the input, call `compareLists`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: removing repeats first, or using `merge` for the union, which keeps `x + y` copies.

**Sort first, then let the set algorithms count the copies.**
