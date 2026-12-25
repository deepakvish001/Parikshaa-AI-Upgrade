## Problem

**Given two lists of patient IDs, which patients are in either, in both, only in the first, and in exactly one?**

```text
Input        Output
3 P4 P9 P4   any: P10 P4 P9
2 P9 P10     both: P9
             morning: P4
             once: P10 P4
```

The morning set is P4 and P9, the evening set is P9 and P10. Together they are three patients. Only P9 is in both, only P4 is morning-only, and P4 with P10 are the ones seen once.

## Understand The Problem

- A list may name a patient twice, but the answer names each patient once.
- Morning-only is one direction; "exactly one round" looks both ways.

> **Note:** the order of the two sides matters only for `-`.

## Coming Up With The Solution

### Example 1: ward with three beds

Say the morning list is `A B C` and the evening list is `C D`. The union is `A B C D`. The intersection is `C`. Morning minus evening is `A B`. The symmetric difference is `A B D`: everything except what the two share.

**Why this example?** all four answers come out different.

### Brute force

For every ID, search the other list with `in`. A list is read from the start each time, so with 30000 IDs on both sides it takes hundreds of millions of comparisons, far over the time limit.

### Optimal

Turn each list into a set once. This also removes the repeats. A set finds a value by its hash, so each operator only walks the sets once. `|` joins them, `&` keeps the shared values, `-` removes the second from the first, and `^` keeps what is in exactly one. The program sorts before printing, because a set has no order of its own.

## Writing The Solution

Read the input, call `compare_rounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: using `a - b` for "exactly one round" and losing the patients seen only in the evening.

**Four questions about two groups are four set operators.**
