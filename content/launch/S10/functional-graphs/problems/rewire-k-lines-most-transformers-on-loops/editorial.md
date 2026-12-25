## Problem

**Change at most k arrows so that as many transformers as possible lie on loops.**

```text
Input           Output
7 2             6
2 1 1 3 4 4 2
```

Transformers 1 and 2 form a loop. The others lead into it, and the longest way is 5, 4, 3 with three transformers. The next best separate chain has one transformer.

## Understand The Problem

- Each transformer has one line, so the picture is loops with trees hanging into them.
- Safe means lying on a loop after all changes.
- At most `k` lines may change, so fewer is allowed.

> **Note:** Changing a line of a loop transformer is never needed, because the loop is already safe.

## Coming Up With The Solution

### Example 1: a tree with one fork

Take to = 1, 1, 2, 3, 2 and k = 2. Transformer 1 loops on itself. Below it, 2 has two branches: 3, 4 of two transformers, and 5 alone. The longest chain is 4, 3, 2 and the next one is just 5. With two changes all 5 transformers become safe.

**Why this example?** The two branches share transformer 2, so their lengths cannot simply be added.

### Brute force

Try every choice of lines and targets. Even for n = 100 and k = 3 this is already more than 10^11 cases.

### Optimal

A new loop made with one changed line follows old lines from the new target up to the changed transformer, so its new members form one upward chain in a tree. With several changes, the new members are covered by at most k chains that share nothing. Every such set is reachable by pointing the top of each chain to its bottom. So we need k disjoint chains of largest total size. Peel the trees from the leaves and at each transformer extend only the longest child chain. The other chains end there. Take the k longest and add the loop transformers.

## Writing The Solution

Read the input, call `mostOnLoops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rewire-k-lines-most-transforme-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding the depths of the k deepest leaves, which counts shared transformers again and again.

**Disjoint vertical chains are chosen greedily: longest branch first.**
