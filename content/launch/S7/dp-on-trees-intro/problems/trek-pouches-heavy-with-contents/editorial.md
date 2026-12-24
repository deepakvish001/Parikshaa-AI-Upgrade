## Problem

**Count the bags whose full weight, with everything inside, is more than the limit.**

```text
Input       Output
5 10        2
2 3 9 4 8
1 1 2 2
```

Bags 4 and 5 sit inside bag 2, which makes it 15 grams. Bag 1 holds bags 2 and 3 and reaches 26. Only these two pass the limit of 10.

## Understand The Problem

- The bags form a tree, and `parent[i]` is the bag directly around bag `i`.
- Full weight means the bag itself plus everything at any depth inside it.
- Exactly `limit` grams is still allowed.

> **Note:** A parent always has a smaller number than the bag inside it. This order lets one backward pass do all the work.

## Coming Up With The Solution

### Example 1: a chain with one extra pouch

Take 4 bags with weights 1, 2, 3, 4 and parents 1, 1, 2. Start with the totals 1, 2, 3, 4. Bag 4 adds 4 into bag 2, which becomes 6. Bag 3 adds 3 into bag 1, which becomes 4. Bag 2 adds 6 into bag 1, which becomes 10.

**Why this example?** Bag 2 must receive bag 4 before it passes its own total up. The walk shows why we go backwards.

### Brute force

Take each bag and add its weight to every bag around it, one step at a time. In a single chain of 100000 bags this is about 5 billion additions, which is too slow.

### Optimal

The full weight of a bag depends only on the bags inside it, and they all have larger numbers. So go from bag n down to bag 2. When you reach a bag, its total is already final, and you add it to the total of its parent. At the end, count the totals above the limit. No recursion is needed.

## Writing The Solution

Read the input, call `heavyBags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trek-pouches-heavy-with-conten-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: going from bag 2 up to bag n. A bag then passes its total up before its own inner bags have arrived.

**A subtree sum is the node plus the sums of its children, so finish children first.**
