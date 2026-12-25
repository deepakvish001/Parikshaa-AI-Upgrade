## Problem

**How do you cut a card and everything under it from a tree that owns its nodes?**

```text
Input      Output
7          1 1
add 50     1 2
add 30     1 3
add 70     1 4
add 20     3 4
depth 20   2 2
cut 30     0 2
depth 20
```

The fourth card, 20, sits at level 3 under 30. `cut 30` destroys two nodes, so two are left, and 20 is no longer found.

## Understand The Problem

- Every node has exactly one owner: the `unique_ptr` above it.
- The second number is the count of live nodes, so a leak shows at once.

> **Note:** this is not the usual tree delete: the cards below do not move up.

## Coming Up With The Solution

### Example 1: one branch

Add 40, 60, 55 and 70. Card 60 is right of 40, and 55 and 70 hang under 60. `cut 60`: walk from the top to the link `root->right`, count the nodes under it, which is 3, and reset that link. Only 40 remains, and `add 55` now hangs it directly under 40.

**Why this example?** one `reset()` removed three nodes without a single `delete`.

### Brute force

Keep all numbers in a list and, for each command, work out every parent again by replaying the insertions. That is far more work than following links, and cuts make the replay tricky.

### Optimal

Walk with a `unique_ptr<Node>*`, so that at the end you hold the owner itself, whether it is `root` or a child link. For `add`, an empty owner receives `make_unique<Node>(x)`. For `cut`, count the subtree and call `reset()`: the node's destructor runs, its members `left` and `right` are destroyed, and so on downward. That destruction is recursive, which is safe here because the chart is never deeper than 4000 cards.

## Writing The Solution

Make one `Chart`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * h) and the extra space is O(q).

Common mistake: calling `release()`, which forgets the pointer and leaks the whole branch.

**Cut the one owner and unique_ptr clears the branch.**
