## Problem

**Grow several word lines at once and rank them by a score that is fair to their lengths.**

```text
Input          Output
2              2
3 2 3 1        -0.700000 1 0
-3 -1 -1.5     -0.700000 1 2 0
-0.4 -2 -0.8   1
-0.3 -1 -3     -1.400000 1 0
3 1 3 0
-3 -1 -1.5
-0.4 -2 -0.8
-0.3 -1 -3
```

The line `1 0` was finished in step 2 and still wins in step 3, because `1 2 0` only reaches the same score and loses the tie.

## Understand The Problem

- The end word counts in the length and in the sum.
- A finished line uses one of the `beam` places.
- At the last step open lines may be returned too.

> **Note:** The result need not be the best line of all. A good line with a weak start can fall out early; a larger `beam` makes that rarer.

## Coming Up With The Solution

### Example 1: the length rule at work

Line A is finished with sum -2 and 2 words. Line B has sum -2.7 and 3 words. By the plain sum A leads. With alpha 1 A has -1 and B has -0.9, so B leads.

**Why this example?** It shows how the order can turn around although both sums stay the same.

### Brute force

Write out all longer lines and add each sum again from the first word. With 50 lines, 200 words and 40 steps this makes 400,000 long lists.

### Optimal

Carry each plain sum along, never the divided score, because the divisor changes with the length. One array operation scores all next words of a line. At most `beam` of them can survive, so only those enter the common list. Sort it by rounded score, then by words.

## Writing The Solution

Read the input, call `best_lines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(longest * beam * V log V) and the extra space is O(beam * (beam + longest)).

Common mistake: Dividing a finished line by the length of the present step. The sum is below zero, so the line would climb just by waiting.

**Remember sums, compare scores, and let finished lines defend their place.**
