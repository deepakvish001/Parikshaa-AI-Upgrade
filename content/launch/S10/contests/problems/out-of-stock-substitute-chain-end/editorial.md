## Problem

**For every product, find the product sent or the length of the loop that the app falls into.**

```text
Input             Output
8                 4 4 4 4 -3 -3 -3 -3
2 3 4 1 6 7 5 5
00010000
```

Product 4 is in stock and stops the walks of 1, 2 and 3. Products 5 to 7 circle, and product 8 joins them, so all four answer -3.

## Understand The Problem

- `s[i]` is the only product checked after `i`.
- A stocked product ends the walk at once, even if it sits on a loop.
- The loop length does not include the products that only lead into the loop.

> **Note:** With one next product each, the drawing is a set of loops with tails hanging from them.

## Coming Up With The Solution

### Example 1: a tail into a loop

Take substitutes 2, 3, 4, 2 with nothing in stock. From 1 the walk is 1, 2, 3, 4 and then 2 again. Product 2 was at place 1 of a path of length 4, so the loop has 3 products. All four products get -3.

**Why this example?** It shows that the tail must be left out of the count.

### Brute force

Walk from every product separately. One chain of 100000 products takes about 10^10 steps.

### Optimal

Keep an answer for every product and the place of each product in the current walk. Walk until a product is in stock, already answered, or already on this path. A stocked product is the answer itself. An answered product passes its answer on. A repeat gives minus (path length - its place). Write this one value on every product of the path. Each product joins a path only once, so the time is O(n).

## Writing The Solution

Read the input, call `finalItem`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:out-of-stock-substitute-chain-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: returning the whole path length for a loop, although the tail is not part of it.

**Solve each path once, and give everything on it the same answer.**
