## Problem

**Count the panel orders whose joints use at least K units of sealant.**

```text
Input   Output
3 3     4
1 3 2
```

In sample 2 the heights are 3, 1, 3, 3. With the short panel at an end the joints are 3, 3, 1. That happens in 12 orders.

## Understand The Problem

- The cost of a joint is the smaller height.
- Panels of equal height are still different, so orders are counted by panels.
- With one panel there is no joint.

> **Note:** There are up to 70! orders, so we can only count them in groups.

## Coming Up With The Solution

### Example 1: two equal tall panels and one short one

Heights 5, 5, 2. Place the first 5: one block. The second 5 either starts another block, or sticks to an end and adds 5. Then 2 arrives, the shortest: with two blocks it can glue them and add 4. A total of 7 means the two tall panels are neighbours and the short one is at an end.

**Why this example?** It uses all three kinds of move.

### Brute force

Make every order and add the joints. It stops being possible after about 11 panels.

### Optimal

Sort the heights from large to small. Keep `ways[j][s]`: the number of ways to have `j` blocks with total `s`. The new panel is the shortest, so any joint it makes costs its own height. It can start a block in one of `j + 1` gaps, stick to one of `2j` block ends, or glue one of `j - 1` neighbouring block pairs. At the end only one block remains; add the ways for all `s ≥ K`.

## Writing The Solution

Read the input, call `countRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:solar-panel-row-long-enough-se-run]]

The time complexity is O(n^3 · H) and the extra space is O(n^2 · H).

Common mistake: inserting from small to large, when the joint cost is not yet known.

**If a pair costs its smaller value, insert in decreasing order.**
