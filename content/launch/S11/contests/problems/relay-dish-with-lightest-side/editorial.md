## Problem

**Among the satellites with a dish, find the one whose largest branch holds the least data.**

```text
Input       Output
5           3 5
4 1 2 3 5
10101
1 2
2 3
3 4
3 5
```

Around satellite 3 the branches hold 5, 3 and 5 units, so its strain is 5. Satellites 1 and 5 have a single link that carries almost everything.

## Understand The Problem

- A link of `s` carries a whole branch of the tree.
- The data of `s` itself is in no branch.
- Only satellites with `1` in the string may be chosen.

> **Note:** Without the dishes and the weights this is the balance point of a tree. With the dishes, the best allowed satellite need not be the nearest one to that point, so every allowed satellite must be measured.

## Coming Up With The Solution

### Example 1: a heavy end

Take a line 1, 2, 3 with data 1, 1, 6 and dishes on 1 and 2. From 1 the only branch holds 7. From 2 the branches hold 1 and 6. So satellite 2 wins with 6.

**Why this example?** The heavy end makes the parent side and the child side very different.

### Brute force

From every dish satellite, walk each branch and add the data. With 40000 satellites this is more than a billion steps.

### Optimal

Root the tree at satellite 1 and list the vertices parent first. Going through the list backwards, add each subtree sum to the parent and remember the largest child sum. The branch through the parent of `s` holds `total - sum[s]`. The strain of `s` is the larger of the two numbers. Check the dish satellites in number order and replace the best only on a strictly smaller strain.

## Writing The Solution

Read the input, call `best_station`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:relay-dish-with-lightest-side-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the branch towards the parent, or using 32-bit sums although the total reaches 4 times 10^10.

**One pass of subtree sums describes every branch of every vertex.**
