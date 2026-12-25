## Problem

**For each camp, find the size of the biggest rising set of camps that ends there.**

```text
Input       Output
5           1 1 2 2 3
5 2 6 4 7
```

Heights 5 and 2 have nothing lower before them, so they give 1. Heights 6 and 4 each follow one lower camp, so 2. Height 7 follows 6 or 4, so 3.

## Understand The Problem

- A climb keeps the walking order and may skip camps.
- Each new camp in a climb must be strictly higher.
- You must print one number for every camp, not only the biggest one.

> **Note:** A climb of one camp is allowed, so no answer is below 1.

## Coming Up With The Solution

### Example 1: a low camp in the middle

Take heights 8, 3, 6, 1, 9. Height 8 gives 1 and height 3 gives 1. Height 6 follows 3, so 2. Height 1 has nothing lower before it, so 1. Height 9 follows 6, so 3.

**Why this example?** The answers do not only grow: after a 2 comes a 1. Each camp has its own answer.

### Brute force

Try all sets of camps and keep the rising ones. With 2000 camps there are far too many sets.

### Optimal

A climb ending at camp `i` is that camp added to a climb ending at an earlier, lower camp. So take the biggest answer among those camps and add 1. Fill from left to right, so the earlier answers are ready. This is about 2 million checks.

## Writing The Solution

Read the input, call `climbLengths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:climbing-chain-ending-at-each-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: looking only at the camp just before. The best camp to come from may be far back.

**Ask the same question for every ending place, and build each answer from earlier ones.**
