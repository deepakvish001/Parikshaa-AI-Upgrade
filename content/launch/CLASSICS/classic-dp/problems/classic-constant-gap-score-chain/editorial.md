## Problem

**Find the most matches that can be picked in order so that each score is d more than the one before.**

```text
Input                 Output
7 2                   4
10 30 12 14 8 16 12
```

With d equal to 2 the picks 10, 12, 14 and 16 form a chain of length 4. No longer chain exists.

## Understand The Problem

- The picked matches keep their order, but they need not be next to each other.
- `d` may be zero, which means equal scores, or negative, which means falling scores.

> **Note:** The score before x in a chain is fixed: it must be x minus d.

## Coming Up With The Solution

### Example 1: a chain with other numbers between

Take d equal to 3 and scores 2, 8, 5, 8, 11. At 2 the chain is 1. At 8 there is no 5 yet, so 1. At 5 the chain is 2. At the second 8 it is 3, and at 11 it is 4.

**Why this example?** The first 8 comes too early to be used, while the second 8 is useful.

### Brute force

For each match, scan all earlier matches for score x minus d and take the best chain. With 100000 matches this is about 5 billion comparisons.

### Optimal

Keep for each score the length of the best chain that ends with it, using only matches seen so far. When score x arrives, the new length is the length stored for x minus d, or 0 if none, plus 1. Store it for x and keep the largest. A later equal score never gets a shorter chain, so overwriting is safe. An interviewer may next hide the difference; then each position keeps its own map.

## Writing The Solution

Read the input, call `longestChain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-constant-gap-score-cha-run]]

The time complexity is O(n) with a hash map, O(n log n) with a tree map and the extra space is O(n).

Common mistake: Looking only at the set of scores, which forgets the match order. Another slip is sorting the scores first.

**When the previous value is known exactly, look it up in a map instead of searching.**
