## Problem

**Choose the order of the villages so that the busiest section is as light as possible.**

```text
Input   Output
3 3     6
110 4
011 3
101 2
```

With village 2 in the middle the two sections carry 6 and 5. Any other middle village gives a section with 7 people.

## Understand The Problem

- A group rides only between its leftmost and rightmost village.
- A group with one village never uses a section.
- A group of three villages is still counted once on a section.

> **Note:** There are up to 30000 groups, but only `2^18` different sets of villages.

## Coming Up With The Solution

### Example 1: one big group

Let villages 1, 2, 3 be one group of 5 people. In any order both sections carry 5. It is not 10, although village 2 in the middle has two partners.

**Why this example?** A group is not a set of pairs. It rides once on each section it covers.

### Brute force

Try every order and add the loads of all sections. With 18 villages there are 6 · 10^15 orders.

### Optimal

Take the section after the first few villages. Call their set `mask`. A group uses the section unless its list is fully inside `mask` or fully outside it. So the load is `all - inside[mask] - inside[rest]`. Here `inside[S]` adds the groups whose list is a subset of `S`: put each group at its own mask, then for every bit add the value without the bit. Now build the line. Let `low` be the smallest `best[mask - v]` over all `v` in the set. Then `best[mask] = max(load(mask), low)`. The answer is `best` of the full set.

## Writing The Solution

Read the input, call `thinnestCable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ropeway-station-order-thinnest-run]]

The time complexity is O(m · n + n · 2^n) and the extra space is O(2^n).

Common mistake: turning a group into pairs of villages, or building the line greedily with the lightest next section.

**If a gap's cost depends only on what is left of it, the line can be built by sets.**
