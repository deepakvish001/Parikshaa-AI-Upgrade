## Problem

**Follow the fixed repair order and stop when at least `P` pairs of villages are linked.**

```text
Input   Output
5 5 7   4 13
1 2 3
3 4 1
2 3 5
4 5 4
1 5 8
```

The repairs cost 1, 3, 4 and 5. They bring the linked pairs to 1, 2, 4 and 10. The fourth repair is the first to reach 7, so she repairs 4 roads and spends 13.

## Understand The Problem

- A pair counts if there is any path between the two villages.
- Skipped roads cost nothing and are not counted.
- The count of pairs can be large, so use 64 bits.

> **Note:** With equal costs the road numbers decide the order, and this can change how many repairs are needed.

## Coming Up With The Solution

### Example 1: two groups that meet late

Take 6 villages and P = 7. Repairs join 1-2, then 3-4, then 5-6, each adding 1 pair: 3 pairs. A road 2-3 then joins two groups of size 2 and adds 4, giving 7. So she stops after 4 repairs.

**Why this example?** The last road adds far more pairs than the earlier ones, because it joins two larger groups.

### Brute force

After each repair relabel a group and count pairs from all sizes: O(n) per repair, O(n · m) in all.

### Optimal

The roads are visited in a fixed order, so only the pair count needs care. Before a merge, the two groups of sizes `a` and `b` have their own inside pairs. After it, every village of one can also reach every village of the other: exactly `a * b` new pairs. A disjoint set already stores sizes, so each repair updates the count at once. Return at the first moment it reaches `P`.

## Writing The Solution

Read the input, call `repairUntil`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spend-until-enough-village-pai-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: adding all pairs of the merged group, which counts the old pairs again.

**A merge of sizes a and b creates a times b new pairs.**
