## Problem

**Keep only the notices that have nothing strictly larger after them.**

```text
Input         Output
6             9 7 7 2
5 9 4 7 7 2
```

In 5, 9, 4, 7, 7, 2 the notice 5 goes because of 9, and 4 goes because of 7. The two sevens stay, since nothing after them is larger.

## Understand The Problem

- "After" means anywhere later, not only the next notice.
- An equal notice later does not remove anything.
- The newest notice always stays.

> **Note:** The answer is never empty, and it reads from large to small with possible equal neighbours.

## Coming Up With The Solution

### Example 1: a big value near the end

Take 4, 6, 1, 8, 3. Reversed it is 3, 8, 1, 6, 4. Keep 3, best is 3. Keep 8, best is 8. The values 1, 6 and 4 are smaller than 8, so they are unlinked. The list is 3, 8, and reversed back it is 8, 3.

**Why this example?** The 8 removes notices far to its left, which a neighbour check would miss.

### Brute force

For each notice, check every later one. If nothing is ever removed, that is about 5 billion checks for 100000 notices.

### Optimal

From the newest end the rule is easy: a notice stays when it is at least as large as the largest seen so far. A singly linked list cannot be walked backwards, but it can be reversed. So reverse it, walk it once with the running maximum, unlink each smaller node by joining the last kept node to the node after it, and reverse again. That is three passes and only a few variables.

## Writing The Solution

Read the input, call `dropOutdone`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hostel-board-outdone-n-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: using `>` in place of `>=`, which removes equal notices. Comparing only with the next notice is wrong too. So is forgetting the second reverse.

**A rule about what comes later becomes a rule about what came before once the list is turned.**
