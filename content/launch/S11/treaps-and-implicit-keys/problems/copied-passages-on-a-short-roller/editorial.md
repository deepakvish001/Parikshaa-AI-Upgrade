## Problem

**Copy passages into a scroll that sheds its start beyond a capacity, and report passage weights.**

```text
Input     Output
4 7 8     9
3 1 4 1   10
2 1 4     8
1 2 3 4   19
2 3 6
1 1 3 0
2 1 3
1 1 8 8
2 1 8
```

The third work shows both parts of the rule: the copy goes to the front and is then partly cut off again.

## Understand The Problem

- A copy leaves the original in place.
- The passage is read before the copy is stitched in.
- The cut is always at the start.

> **Note:** Lengths reach 10^14, and a total up to 9 · 10^14.

## Coming Up With The Solution

### Example 1: copy inside itself

Take 2 7 5 and copy places 1 to 3 after the first sign, with room for 5. We get 2 2 7 5 7 5, then the first sign is shed: 2 7 5 7 5. Places 2 to 4 weigh 7 + 5 + 7 = 19.

**Why this example?** The paste point lies inside the passage, and the capacity cuts one sign.

### Brute force

Write the signs in a list and copy them. The scroll can reach 10^14 signs, which does not fit in any memory.

### Optimal

Store the scroll as an implicit treap whose nodes are never changed. A split returns new nodes along its path and shares the rest, so splitting the same root twice is safe. Cut the root at p, take the passage with two more splits, and merge the three parts. Then split off whatever exceeds cap from the front. Stored priorities would be copied along with nodes and ruin the balance, so merge chooses the left root with probability proportional to its size. A question adds whole subtree sums on the way down.

## Writing The Solution

Read the input, call `wrappedScroll`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:copied-passages-on-a-short-rol-run]]

The time complexity is O(n + q log cap) and the extra space is O(n + q log cap).

Common mistake: changing a node in place, which also changes every copy that shares it.

**When pieces are copied, share them: persistence plus size-weighted merging.**
