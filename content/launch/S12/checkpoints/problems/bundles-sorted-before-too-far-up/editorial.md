## Problem

**Sort as many letters as possible when each letter may only climb a limited number of steps.**

```text
Input     Output
3         7
0 0 4 0
1 3 1 1
1 5 2 1
```

Offices 2 and 3 sort 1 and 2 letters themselves. Five letters are left and may climb to office 1, which has room for 4. So 3 + 4 = 7.

## Understand The Problem

- `c_i` is shared by all letters that reach office `i`, from any office below.
- `k_i` belongs to the letters that start at office `i`.
- Letters can be split, and some may stay unsorted.

> **Note:** Work from children to parents. Parent numbers are smaller, so going from `n` down to 1 is enough.

## Coming Up With The Solution

### Example 1: two groups on a chain

Office 3 has 5 letters that may climb one step, and office 2 has 5 that may climb one step too. Each office sorts 2 letters. At office 3 two are sorted and 3 move to office 2. Office 2 must choose: the 3 cannot go higher, its own 5 can. It spends both places on the urgent ones; its own 5 can still go to office 1.

**Why this example?** The order of serving changes the answer here.

### Brute force

A maximum flow from letter groups to the offices they may reach is correct but far too slow for 25000 offices.

### Optimal

At office `u`, every waiting letter can use `u` and then the same offices above, up to its own limit. So serving the ones with the lowest reach first is never worse. Store `(highest depth it may reach, count)` in a heap with the deepest limit on top. After serving, pop letters whose limit is `u` itself. Merge the smaller heap into the parent's heap.

## Writing The Solution

Read the input, call `mostSorted`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bundles-sorted-before-too-far-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: forgetting to drop letters that cannot climb any further.

**When all demands share the road above, serve the one with the least road first.**
