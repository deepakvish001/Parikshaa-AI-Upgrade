## Problem

**For every m, choose m labels so that the shared starting letters over all pairs add up to as little as possible.**

```text
Input   Output
4       0 0 1 3
ab
ac
ad
b
```

Three of ab, ac, ad are under the letter a, and b is apart. Up to two boxes cost nothing. Each further label under a shares that letter with those already there.

## Understand The Problem

- A pair counts once for every letter of their common start.
- Boxes are chosen, so equal labels can both be used.
- Every m has its own answer.

> **Note:** The answers are running sums, so one list gives all of them.

## Coming Up With The Solution

### Example 1: two deep labels and one shallow

Take aa, ab and c. In the letter tree, node a holds two labels. Their costs there are 0 and 1. The root merges them with c, which costs 0, and gets 0, 0, 1. The answers are 0, 0, 1.

**Why this example?** It shows that the second label under a letter is the first one that costs anything.

### Brute force

Try every set of boxes and add all pairs. With 50000 boxes the number of sets is hopeless.

### Optimal

Put the labels in a letter tree. Each pair counts once for every node, except the root, on both paths, so a node with x chosen labels below adds x(x-1)/2. Each node keeps the extra cost of its 1st, 2nd, ... label in growing order. A node takes its next label from the child where it is cheapest, so it merges the children's lists and sorts them. Passing through the node itself adds 0, 1, 2, ... in that order, so the list still grows. This growth is why taking the cheapest each time is safe. A list is as long as the labels below, so all lists together are at most the total length.

## Writing The Solution

Read the input, call `trayCosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:front-tray-labels-least-alike-run]]

The time complexity is O(L log L), L is the total length and the extra space is O(L).

Common mistake: spreading the labels evenly over the next letters. A branch that splits late is more expensive than one that splits at once.

**When each extra item costs more than the last, merge the sorted lists of costs.**
