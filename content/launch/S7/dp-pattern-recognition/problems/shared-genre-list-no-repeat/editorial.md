## Problem

**Find the longest list that both halls can get by crossing out and that has no equal neighbours.**

```text
Input   Output
ABBA    3
ABAB
```

ABBA and ABAB share ABA. Longer shared lists such as ABB have equal neighbours.

## Understand The Problem

- Crossing out keeps the order.
- The two halls may use different positions.
- Only neighbours in the result matter.

> **Note:** Films next to each other in an input may be apart in the result, and the other way round.

## Coming Up With The Solution

### Example 1: repeats that must be broken

Take AACA and ACAA. The shared list AAA is as long as ACA, but only ACA is allowed, so the answer is 3.

**Why this example?** Two lists of equal length compete, and only one follows the rule.

### Brute force

Cross out letters in every way. With 700 films there are 2^700 ways.

### Optimal

For the first `i` films of one list and `j` of the other, keep five numbers, the longest valid list ending in each genre. They inherit from the pairs with `i − 1` or `j − 1`. If the two films match genre `g`, then a list ending in any other genre at `(i − 1, j − 1)` can grow by one and end in `g`.

## Writing The Solution

Read the input, call `longestShared`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shared-genre-list-no-repeat-run]]

The time complexity is O(5 · |a| · |b|) and the extra space is O(5 · |b|).

Common mistake: solving the ordinary common subsequence and cleaning it up afterwards. The best valid list can use other films.

**When a rule links neighbours, remember the last item chosen.**
