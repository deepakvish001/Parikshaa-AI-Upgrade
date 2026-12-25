## Problem

**Sell exactly `k` mangoes from the heaps for the most money, where a mango earns the current size of its heap.**

```text
Input     Output
4 14      66
8 6 5 3
```

The heaps are 8, 6, 5 and 3 and there are 14 sales. The highest prices are taken first: 8, 7, then 6 twice, then 5 three times and 4 three times, then 3 four times. Together they give 66.

## Understand The Problem

- Each heap offers the prices `a`, `a - 1`, down to 1.
- A heap offers its prices from high to low, so the best prices can always be taken.
- The answer is the sum of the `k` largest prices among all these.

> **Note:** The result can reach about 5 × 10^17, so it needs 64 bits, and `BigInt` in JavaScript.

## Coming Up With The Solution

### Example 1: two heaps

Take heaps 6 and 4 with 7 sales. The tall heap alone sells 6 and 5, which is 11. Now both are at 4. There remain 5 sales for two heaps, so two full levels sell 4, 4, 3, 3, which is 14, and one mango is left at 2. The total is 11 + 14 + 2 = 27.

**Why this example?** It shows both parts of the method: a full block, then full levels with a leftover.

### Brute force

Split the `k` sales over the heaps in every possible way with a table. That needs about `n` times `k` steps, or 10^14 at the limits. Even taking one mango at a time from a priority queue needs a billion steps.

### Optimal

Selling a dearer mango first never hurts, so we need the `k` largest prices. Sort the heaps from tall to short and add a 0 at the end. With the first `c` heaps all at height `h` and the next heap at `low`, a block holds `c × (h − low)` mangoes. If `k` covers it, add `c` times the sum from `low + 1` to `h` and move on. Otherwise sell `k // c` full levels, then `k % c` mangoes one level lower, and stop. Sorting costs `O(n log n)` and the walk is linear.

## Writing The Solution

Read the input, call `mostMoney`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mango-heaps-best-sale-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping the total in a 32-bit int, or forgetting the leftover mangoes of the last level.

**When k is huge but the heights repeat, sell whole levels with a formula, not single items.**
