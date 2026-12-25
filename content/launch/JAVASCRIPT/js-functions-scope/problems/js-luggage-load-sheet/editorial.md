## Problem

**Accept any number of groups and any number of weights, and sum up the load.**

```text
Input     Output
2         3 32 1
20 2      0 0 0
2 12 25
1 20
15 0
```

The two groups of the first bus join into 12, 25, 20. Only 25 is above 20, so the loaded weight is 32. The second bus has no group, so both functions receive nothing extra and the answer is all zeros.

## Understand The Problem

- The weights arrive as separate arguments, not as one array.
- The number of groups is not fixed and can be zero.

> **Note:** a bag equal to the limit is loaded.

## Coming Up With The Solution

### Example 1: three porters

Take limit 8 and groups `[8]`, `[]`, `[9, 2]`. `joinGroups` receives three arguments and its rest parameter holds all three arrays; flattened they give 8, 9, 2. The call `loadSheet(8, ...all)` turns that into `loadSheet(8, 8, 9, 2)`. The first 8 is `limit`, the other three fill `weights`. The result is 3 bags, 10 loaded, 1 heavy.

**Why this example?** the same number appears once as the limit and once as a bag.

### Brute force

Every ordinary function has an `arguments` object that lists all values passed. Looping over it by index from 1 works, but it is not a real array, and arrow functions do not have it.

### Optimal

Write `...groups` and `...weights` as the last parameter. JavaScript collects the remaining arguments into a fresh array, which is empty when there are none. Flatten the groups with two loops. Then walk the weights once: add a light bag to the total, count a heavy one. The count of bags is the length of the array.

## Writing The Solution

Read the input, call `loadSheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total weights) and the extra space is O(total weights).

Common mistake: writing `loadSheet(limit, weights)` without the dots; then `weights` is just the first bag, a number, not a list.

**Dots in the definition gather arguments; dots in the call spread them out.**
