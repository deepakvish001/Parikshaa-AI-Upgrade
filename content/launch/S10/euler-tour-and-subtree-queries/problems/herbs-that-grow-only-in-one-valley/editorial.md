## Problem

**After changes, count the herb kinds that grow nowhere outside the subtree of v.**

```text
Input     Output
4 4       2
1 2 2     1
1 2 2 3   2
2 2
1 1 2
2 2
2 1
```

Below village 2 are villages 2, 3 and 4. At first they hold every plant of kinds 2 and 3. When village 1 takes kind 2, that kind leaves the subtree of village 2.

## Understand The Problem

- A kind with no village is never counted.
- The asked village itself belongs to its own subtree.
- One change can affect two kinds: the old one and the new one.

> **Note:** Counting inside the subtree is hard to update. Look for one place that stands for a whole kind.

## Coming Up With The Solution

### Example 1: three villages of one kind

Village 1 has children 2 and 3. Kind 7 grows at 2 and 3, so its special village is 1, and only village 1 counts it. If village 3 changes to kind 8, the special village of 7 moves down to 2, and kind 8 sits at 3.

**Why this example?** Removing one village moves the mark down, which is the case that is easy to forget.

### Brute force

For every question walk the subtree and compare counts. This is about 2 billion steps.

### Optimal

All villages of a kind are below v exactly when their lowest common ancestor is below v. Sort these villages by entry time. Their common ancestor is that of the first and the last one, because every other one lies between them in the tour. So each kind needs only a sorted list of entry times. Put one mark at its common ancestor in a Fenwick tree over entry times. A change removes a time from one list, adds it to another, and moves at most two marks. A question sums the block of v.

## Writing The Solution

Read the input, call `localHerbs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:herbs-that-grow-only-in-one-va-run]]

The time complexity is O((n + q) log n), plus short list moves and the extra space is O(n).

Common mistake: moving the mark of the new kind only.

**Replace a whole group by its common ancestor, and a subtree question becomes a range sum.**
