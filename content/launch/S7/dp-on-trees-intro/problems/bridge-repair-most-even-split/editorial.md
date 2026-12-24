## Problem

**Close one bridge so that the two groups of villages have residents as equal as possible.**

```text
Input       Output
5           2 1
4 1 6 3 5
1 1 2 2
```

Without bridge 2, one group is villages 2, 4 and 5 with 9 residents. The rest hold 10, so the gap is 1, and no other bridge does better.

## Understand The Problem

- Bridge `i` joins village `i` to its parent, so there are `n - 1` bridges, numbered 2 to n.
- The gap counts residents, not villages.
- On equal gaps the smaller bridge number wins.

> **Note:** The network is a tree, so closing any bridge always makes exactly two groups.

## Coming Up With The Solution

### Example 1: a line of three villages

Take villages with 2, 3 and 7 residents, joined as a line 1, 2, 3. The total is 12. Village 3 alone has 7, so closing bridge 3 gives 5 against 7, gap 2. Villages 2 and 3 together have 10, so closing bridge 2 gives 2 against 10, gap 8. Bridge 3 wins.

**Why this example?** The most even cut is not the middle of the line. It depends on where the residents are.

### Brute force

Close each bridge, search for the villages that are cut off, and add up both sides. This repeats a full pass for every one of 100000 bridges, about 10 billion steps.

### Optimal

Closing bridge i cuts off exactly the subtree of village i. Find all subtree totals by going from village n down to 2 and adding each into its parent. Then the total of village 1 is T, and bridge i has the gap |T - 2 * total[i]|. Try every bridge and replace the best only when the gap is strictly smaller.

## Writing The Solution

Read the input, call `evenBridge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bridge-repair-most-even-split-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking only at the bridges next to village 1. The most even cut can be deep inside the tree.

**Cutting a tree edge splits it into one subtree and the rest.**
