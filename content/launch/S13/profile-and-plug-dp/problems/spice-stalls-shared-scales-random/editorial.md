## Problem

**Find the expected largest number of pairs of neighbouring traders.**

```text
Input    Output
2 2      748683266
100 50
100 50
```

The two left traders always make a pair. In one of four equal cases both right traders come and make a second one, so the mean is `5 / 4`.

## Understand The Problem

- A trader is in at most one pair, and pairs need a common side.
- The clerk sees the whole market first, so the pairs are always the best possible.
- Chances of different places multiply.

> **Note:** We need the mean of a maximum. It is not the maximum of means.

## Coming Up With The Solution

### Example 1: one row of three places

Let all three traders come. After the first, the best is 0 pairs and he can stay free at cost 0. After the second, the best is 1 pair, and keeping the second one free costs 1. The third trader can pair with the second only if we pay this 1, so the best stays 1.

**Why this example?** It shows what the list says: the price of a free trader.

### Brute force

Go through all markets and find the best pairing of each. There are `2^600` markets.

### Optimal

For a known market, a border DP keeps for each set of border places the most pairs with traders of this set still free. Write each number as the cost against the best one. The costs are small, and only about 900 different lists exist for 6 columns. Build all of them first, with their two moves: a trader comes or not. A second DP carries the chance of each list. The best number itself is not in the state: when a move raises it by 1, add the chance of this move to the answer.

## Writing The Solution

Read the input, call `expectedPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spice-stalls-shared-scales-ran-run]]

The time complexity is O(c · S · 2^c + r · c · S), S ≤ 1000 different lists and the extra space is O(S · 2^c).

Common mistake: keeping only pairings that are the best so far. In a row of four, one pair less can let both ends pair downwards.

**If the inner DP is a small table, let the table be the state.**
