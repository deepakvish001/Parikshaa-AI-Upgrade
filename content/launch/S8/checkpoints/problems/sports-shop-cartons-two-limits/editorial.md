## Problem

**Find the smallest carton strength with which all items, taken in order, fit into k cartons of at most c items.**

```text
Input           Output
6 3 2           80
1 1 1 1 40 40
```

There are 6 items, 3 cartons and at most 2 items in each, so every carton takes exactly 2. The pairs are (1, 1), (1, 1) and (40, 40), and the heaviest pair weighs 80.

## Understand The Problem

- The order of the items cannot change.
- A carton has two limits: weight at most `W` and items at most `c`.
- If `n > k × c`, the answer is `-1` whatever the strength.

> **Note:** Without the item limit the sample would need only strength 40, so the second limit really changes the answer.

## Coming Up With The Solution

### Example 1: two cartons and a heavy item at the end

Take weights 4, 2, 7 with 2 cartons of at most 2 items. Strength 7 gives cartons (4, 2) and (7), so it works. Strength 6 cannot hold the item of weight 7. The answer is 7.

**Why this example?** It shows that the heaviest item is the lowest value worth testing.

### Brute force

Try each strength starting from the heaviest item and pack greedily. The answer can be in the hundreds of millions, and every try reads 100000 items, so it is far too slow.

### Optimal

A stronger carton never makes packing harder, so the working strengths form one block at the top. Binary search between the heaviest item and the total weight. To test a value, fill the current carton with the next item unless it would pass the weight or already has c items, and then start a new carton. Filling greedily uses the fewest cartons.

## Writing The Solution

Read the input, call `smallestStrength`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sports-shop-cartons-two-limits-run]]

The time complexity is O(n · log S), S is the total weight and the extra space is O(1).

Common mistake: checking only the weight and forgetting the item count.

**When a bigger limit can only help, search the limit and test it greedily.**
