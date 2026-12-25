## Problem

**For each mask, find how many new actors of that sort can join without leaving anyone undressed.**

```text
Input   Output
2 2 3   1 2 2
3 2
2 1
1 3
1 2 3
```

The sets {1}, {2} and {1,2} have spare 1, 2 and 2. A new actor of kind 1 only is limited by the smallest of {1} and {1,2}, which is 1.

## Understand The Problem

- `stock[j]` is the number of costumes of kind `j + 1`.
- A group is many actors with one mask, so there can be billions of actors.
- Each question is asked about the original troupe.

> **Note:** There are far too many actors to match one by one, but only 2^18 sets of kinds.

## Coming Up With The Solution

### Example 1: three kinds in a chain

Stock 2, 2, 2. Two actors fit kinds 1 or 2, two fit kinds 2 or 3. For a new actor of kind 1 only, the set {1} has spare 2, but {1,2} has spare 4 - 2 = 2 and {1,2,3} has spare 6 - 4 = 2. The answer is 2.

**Why this example?** Several larger sets contain the new mask, and any one of them can be the limit.

### Brute force

For every question, check every larger set and add up the groups again. That is billions of steps.

### Optimal

By Hall's theorem everyone can be dressed exactly when every set T of kinds has at least as many costumes as actors whose mask lies inside T. New actors with mask q count in every T that contains q. So the answer is the smallest spare over those T. Compute the locked actors of all T with a sum over subsets, subtract from the stock, then take the minimum over supersets in the same way.

## Writing The Solution

Read the input, call `moreHires`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:how-many-more-can-we-hire-run]]

The time complexity is O(m · 2^m + n + q) and the extra space is O(2^m).

Common mistake: checking only the set equal to q. A bigger set can be tighter.

**Few kinds and many people: apply Hall to the kinds.**
