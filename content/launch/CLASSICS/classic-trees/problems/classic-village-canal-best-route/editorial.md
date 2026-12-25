## Problem

**Find the largest total of a path between any two houses.**

```text
Input    Output
5        13
-6 2 3
4 0 0
8 4 5
5 0 0
-2 0 0
```

House 4 has 5 and house 3 has 8, a total of 13. House 5 is negative, so we do not go there. Going up to house 1 costs 6 and gains only 4.

## Understand The Problem

- A path may go up and then down, but it turns at most once, at its highest house.
- The path has at least one house.

> **Note:** A child with number 0 has downward total 0, the same as skipping it.

## Coming Up With The Solution

### Example 1: a bend that pays

Take a house with value -1 and two children, each with 10. Each child has downward total 10. At the top the path is 10 - 1 + 10 = 19. Its own downward total is 9, only one side.

**Why this example?** The answer uses both sides, but the parent may take only one. These are two different numbers.

### Brute force

Start a walk from every house and follow all lanes without turning back. It is correct, but with 40000 houses it takes about 1.6 billion steps.

### Optimal

Every path has one highest house. For that house the path is its value plus the best downward path of each child, but only if positive. Because a child has a larger number than its parent, go from house n to house 1. Then both children are ready. Store `down`, the best path that starts at the house and goes down, and keep the best candidate. One pass, O(n), no recursion.

## Writing The Solution

Read the input, call `bestRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-village-canal-best-rou-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: returning both sides to the parent, or starting the answer at 0.

**Keep two numbers apart: what you answer here and what you pass up.**
