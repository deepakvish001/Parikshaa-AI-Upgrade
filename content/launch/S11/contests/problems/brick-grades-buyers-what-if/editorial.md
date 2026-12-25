## Problem

**For each what-if on one grade, find the largest number of bricks that can be sold.**

```text
Input   Output
2 2 3   9
5 4     4
1 3     13
3 10
0 5
0 0
1 100
```

In the first question nothing changes, so all 9 bricks sell. With grade 0 gone only the second buyer can buy, and only 4 bricks.

## Understand The Problem

- A buyer takes bricks only from the grades in his mask.
- He may be served partly, so this is a flow of bricks.
- Every question starts again from the given stock.

> **Note:** A flow from grades to buyers is limited by its smallest cut.

## Coming Up With The Solution

### Example 1: a picky buyer and a flexible one

Take stock 3 and 3. Buyer A accepts grade 0 and needs 5, buyer B accepts both and needs 2. For C empty the total need is 7. For C equal to grade 0 it is 3 + 0 = 3 plus B, who accepts grade 1, so 3 + 2 = 5. For both grades it is 6. The smallest is 5.

**Why this example?** The tight set here is grade 0 alone, not all the stock and not all the need.

### Brute force

Run a maximum flow for every question. That is 20000 flows with 20000 buyers, far too slow.

### Optimal

Cut the grades in a set C. Every buyer who accepts a grade outside C must then be cut too. So the answer is the minimum over C of stock(C) + total need − need inside C. A sum over subsets gives the need inside every C. Changing grade g only affects sets that contain g: keep the minimum without g, and the minimum with g minus its stock. The answer is min(first, second + v).

## Writing The Solution

Read the input, call `whatIf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:brick-grades-buyers-what-if-run]]

The time complexity is O(n + k · 2^k + q) and the extra space is O(2^k).

Common mistake: keeping the tight set fixed after the change. Another set can become the smallest.

**Few types and many buyers: think of cuts over subsets of types.**
