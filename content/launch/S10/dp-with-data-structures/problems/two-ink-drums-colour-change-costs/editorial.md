## Problem

**Decide which drum to overwrite at each job so that the total price of loading colours is smallest.**

```text
Input       Output
5 3         13
1 2 3 1 2
5 2 4
```

Loading 1, 2, then 3 over 2, and 2 once more costs 5 + 2 + 4 + 2 = 13.

## Understand The Problem

- A job is free when its colour is already in a drum.
- The price depends on the colour you load, not on the one thrown out.
- The drums are not ordered.

> **Note:** The usual rule of dropping the colour needed latest fails when prices differ.

## Coming Up With The Solution

### Example 1: a dear colour

With prices 100, 1, 1 and jobs 1 2 3 2 3 2 1, colour 1 should stay in a drum all the time and the other drum should switch between 2 and 3.

**Why this example?** It shows that the price of reloading matters more than the next use.

### Brute force

Keep the best cost for every pair of colours. There can be about 10^10 pairs.

### Optimal

After job i one drum holds a[i], so the state is the other colour y. Skip a repeated colour. For a new colour a after p: every state y other than a pays w[a] and keeps y, or keeps a[i] = p instead. So all states rise by w[a], the state y = a is removed, and state y = p becomes the smaller of the old cost of y = a and the old minimum plus w[a]. That value is also the new minimum.

## Writing The Solution

Read the input, call `minInkCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-ink-drums-colour-change-co-run]]

The time complexity is O(n + k) and the extra space is O(k).

Common mistake: using a greedy rule, or forgetting that the state y = a gets the new job for free.

**When almost the whole table changes in the same way, store the change once.**
