## Problem

**For each x, count the people in the invite team under x, including x.**

```text
Input   Output
10 4    6
2       3
3       2
5       10
1
```

With 10 people, the team of 2 has generations 2, then 4 and 5, then 8 to 11. Number 11 did not register, so only 8, 9 and 10 count. The total is 6.

## Understand The Problem

- Person `i` invited `2i` and `2i + 1`, the numbering of a heap.
- n is up to 10^15, far too big to build the chain.
- The team always contains x itself.

> **Note:** A generation of one team is made of numbers that follow each other without a gap.

## Coming Up With The Solution

### Example 1: a small team with a cut last row

Take n = 13 and x = 3. The first generation is 3, so 1 person. The next is 6 to 7, so 2 more. The next is 12 to 15, but only 12 and 13 exist, so 2 more. The one after starts at 24, above 13. The total is 5.

**Why this example?** The last generation is only partly filled, which is the case that needs the limit.

### Brute force

Count the team person by person, by walking from x to everyone below. For x = 1 that means 10^15 steps.

### Optimal

Keep `first` and `last`, the ends of the current generation, starting at x. While `first` is at most n, add the numbers from `first` to the smaller of `last` and n. Then the next generation starts at twice `first` and ends at twice `last` plus 1. There are at most about 50 generations.

## Writing The Solution

Read the input, call `teamSizes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-invite-chain-people-under-run]]

The time complexity is O(q log n) and the extra space is O(1) besides the answers.

Common mistake: adding the whole generation and forgetting that numbers above n do not exist.

**In a complete tree a subtree is a few ranges, not a list of nodes.**
