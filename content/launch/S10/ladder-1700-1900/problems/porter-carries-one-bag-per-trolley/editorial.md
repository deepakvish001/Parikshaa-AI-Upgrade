## Problem

**Find the smallest trolley limit when each trolley has one bag carried by hand.**

```text
Input         Output
6 2           10
5 5 9 5 5 9
```

With limit 10, bags 5, 5, 9 go together: the porter takes the 9 and the trolley holds 10. The next three bags do the same. With limit 9 two trolleys are not enough.

## Understand The Problem

- Each trolley takes neighbouring bags, so a plan is a cut of the line into blocks.
- A block is fine when its sum minus its largest bag is at most `C`.
- We may use fewer than `m` trolleys.

> **Note:** The porter should always carry the heaviest bag of his block.

## Coming Up With The Solution

### Example 1: the answer is below the heaviest bag

Take 1, 9, 1, 8 and 2 trolleys. With limit 1 the first trolley takes 1, 9 and the porter carries the 9, so 1 stays. The next bag 1 would make 2, so a new trolley starts with 1, 8, and the porter carries the 8. Two trolleys are enough, and limit 0 needs more.

**Why this example?** The heaviest bag is 9, but the answer is only 1.

### Brute force

A table over prefixes and trolley counts tries every last block. It costs about `n² · m`, far too slow for 100000 bags.

### Optimal

A larger limit never needs more trolleys, so we binary search it. For one limit, the value sum minus maximum never falls when a block gets one more bag. So a long block that fits has only fitting pieces, and filling each trolley as far as possible uses the fewest trolleys. Keep the sum and the maximum of the current block. When sum minus maximum passes the limit, start a new block with this bag.

## Writing The Solution

Read the input, call `smallestLimit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:porter-carries-one-bag-per-tro-run]]

The time complexity is O(n log S), S is the total weight and the extra space is O(1).

Common mistake: starting the search at the heaviest bag, or letting the porter take the first bag that does not fit.

**If a block's cost only grows as the block grows, greedy filling checks a limit in one pass.**
