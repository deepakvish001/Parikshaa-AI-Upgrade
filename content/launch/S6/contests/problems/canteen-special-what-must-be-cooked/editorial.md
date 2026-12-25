## Problem

**Make item s and find the total work for one cook and the finishing time with many cooks.**

```text
Input         Output
5 5 1 1       17 14
5 3 7 2 100
1 2
1 3
2 4
3 4
4 5
5
```

Item 5 is ready, so it costs nothing. Items 4, 2, 3 and 1 are made, 17 minutes of work. The slowest chain is 4, 3, 1, which is 2 + 7 + 5 = 14.

## Understand The Problem

- A need `a b` says that `b` comes first.
- A ready item costs nothing, and its own needs do not matter.
- An item used by two others is made only once.

> **Note:** With enough cooks the answer is the heaviest chain of needs that ends at s.

## Coming Up With The Solution

### Example 1: a base used twice

Item 1 needs 2 and 3, and both need 4. Times are 1, 2, 3, 4 and nothing is ready. One cook works 10 minutes. With more cooks, 4 ends at 4, item 2 at 6, item 3 at 7, and item 1 at 8.

**Why this example?** The base item 4 is shared, so adding it once matters.

### Brute force

Read all needs again and again until nothing changes. A long chain needs as many rounds as it has items.

### Optimal

Start a depth first walk at s and do not enter ready items. An item is handled after all its needs. Then add its time to the total, once. Its finish time is its own time plus the largest finish among its needs, with 0 for a ready one. The finish of s is the second answer.

## Writing The Solution

Read the input, call `cookTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-special-what-must-be-c-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: walking through a ready item and cooking what it needed.

**Cut the graph at what is already done, then take sum and longest path.**
