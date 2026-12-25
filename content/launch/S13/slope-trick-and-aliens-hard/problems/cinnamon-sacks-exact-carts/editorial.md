## Problem

**Cut the row into exactly `k` parts of at least `least` sacks so that the sum of the squared loads is smallest, and print the parts.**

```text
Input           Output
7 3 2           129
6 2 3 1 3 1 3   2 2 3
```

Heavy sack 1 goes with the next one, load 8. The other loads are 4 and 7. The squares add up to 129.

## Understand The Problem

- A part is a run of neighbours, and its order is fixed.
- `k · least > n` is the only impossible case.
- Any best loading is accepted.

> **Note:** Empty sacks make many loadings equal.

## Coming Up With The Solution

### Example 1: two heavy sacks together

Take 0, 0, 9, 9, 0, 0 with `least = 2`. Two carts carry 9 and 9: wear 162. Three carts must carry 0, 18, 0: wear 324. More carts are worse, so only a fee of about -162 per cart leads to three.

**Why this example?** It shows that the fee can be negative.

### Brute force

A table over carts and sacks with every last cart takes `k · n^2` steps, about 10^12.

### Optimal

With a fee per cart the count is free, and a queue of lines finds the cheapest loading in linear time. The least wear is convex in the number of carts, so a binary search finds the fee. Break ties by the number of carts, once to the fewest and once to the most. If `k` lies between, some cart of `few` covers the matching cart of `many`. Swap the two tails there. For squares the two new carts together wear no more than the two old ones, so the joined loading is cheapest, and it has `k` carts.

## Writing The Solution

Read the input, call `loadCarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cinnamon-sacks-exact-carts-run]]

The time complexity is O(n log S), S is the square of the total weight and the extra space is O(n).

Common mistake: printing the loading of the found fee and hoping that it has `k` carts.

**Two cheapest plans that cross can exchange their tails, and so every count between them is reached.**
