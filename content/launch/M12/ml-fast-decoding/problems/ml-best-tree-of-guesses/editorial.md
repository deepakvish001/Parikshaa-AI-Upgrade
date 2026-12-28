## Problem

**Choose the tree of guesses with the most expected tokens for its time.**

```text
Input                     Output
1                         1.674074074 3 2
2 3 2 0.100000 0.050000
0.6000 0.3000
```

The three likeliest nodes are 0.6, 0.36 and 0.3. Together with the free token that is 2.26 tokens, and the time is 1.35 for 3 nodes on 2 levels.

## Understand The Problem

- A node adds the product of the chances on its way, whatever else is in the tree.
- Depth and nodes are paid separately.
- The empty tree has speed 1, so the answer is never below 1.

> **Note:** Growing by the most likely node alone is not enough. The next likely node may open a new level and cost a full draft step, while a sibling is almost as likely and free of that.

## Coming Up With The Solution

### Example 1: two ranks, cheap nodes

Chances 0.5 and 0.4, two nodes. The two likeliest are 0.5 and 0.4 at level 1: tokens 1.9 at depth 1. The chain gives 0.5 and 0.25: 1.75 at depth 2. The flat tree wins on both counts.

**Why this example?** It shows that second choices high up often beat first choices deep down.

### Brute force

Try every tree. With 3 ranks there are already 273 trees of 5 nodes with the root counted in, and the number grows about sixfold with each further node.

### Optimal

The mean of a sum is the sum of the means, so each node has a fixed worth: its path chance. Fix the depth limit `d`; the best `m` nodes up to level `d` have the largest worths, and parents are included because a product never grows. For level `d + 1`, multiply the kept chances by `r` and keep the `N` largest. Merge, take running sums, divide by the times, and compare over all `d` and `m`. If the chosen nodes do not reach level `d`, the smaller limit has already given them a better time.

## Writing The Solution

Read the input, call `best_tree`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(D * N * B * log(N * B)) and the extra space is O(N * (B + D)).

Common mistake: Running one search with the full depth `D` and reading the best size from it. Shallow trees that skip likely deep nodes are then never seen.

**Fix the awkward cost first; what remains is taking the largest numbers.**
