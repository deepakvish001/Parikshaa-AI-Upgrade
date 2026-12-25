## Problem

**Count the trios whose three pairs are all worked or all not worked.**

```text
Input   Output
5 4     3
1 2
2 3
1 3
3 4
```

The partner counts are 2, 2, 3, 1, 0. The sum of d(4 - d) is 4 + 4 + 3 + 3 + 0 = 14, so 7 trios are mixed and 10 - 7 = 3.

## Understand The Problem

- A trio is a set of three actors, so order does not matter.
- A pair either has worked together or has not.
- The answer can be about 1.7 x 10^14, so use 64 bits.

> **Note:** Only how many partners each actor has decides the answer.

## Coming Up With The Solution

### Example 1: four actors

Take 4 actors with the single pair 1 and 2. Actors 1 and 2 have d = 1, giving 1 x 2 = 2 each, the others give 0. The sum is 4, so 2 trios are mixed. There are 4 trios, so 2 are balanced: {1, 3, 4} and {2, 3, 4}.

**Why this example?** One pair breaks exactly the trios that contain it, which is easy to see.

### Brute force

Check every trio. With 100000 actors there are about 1.7 x 10^14 of them.

### Optimal

Count the mixed trios from their corners. A corner is an actor in a trio who worked with one of the other two and not with the other. A trio with 1 or 2 worked pairs has exactly two corners, and a balanced trio has none. An actor with d partners is a corner for d x (n - 1 - d) choices. Add these up, halve the sum, and subtract from C(n, 3). This counts one thing in two ways.

## Writing The Solution

Read the input, call `sameTrios`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-film-set-all-or-none-tri-run]]

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: writing n - d instead of n - 1 - d, or forgetting to halve.

**When trios are hard, count pairs seen from one corner and divide by how often each trio is seen.**
