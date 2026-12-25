## Problem

**Match as many volunteers as possible with shirts of their size or one size bigger.**

```text
Input     Output
4         5
3 1 0 2
1 4 1 1
```

The single size 1 shirt goes to size 1. The 2 still waiting and the 1 of size 2 use 3 of the 4 size 2 shirts. 1 volunteer of size 4 gets the size 4 shirt: 5.

## Understand The Problem

- A volunteer of size `i` fits shirts `i` and `i+1` only.
- A volunteer left after size `i+1` gets nothing.
- The count can pass 2^31.

> **Note:** Volunteers of size `i-1` have their last chance at shirts of size `i`, while volunteers of size `i` still have size `i+1`.

## Coming Up With The Solution

### Example 1: the order matters

Sizes 1 and 2 have 1 volunteer each. The shirts of sizes 1, 2, 3 are 0, 1, 1. At size 2 the one shirt goes to the size 1 volunteer. The size 2 volunteer waits and takes the size 3 shirt. Both are dressed.

**Why this example?** Giving the size 2 shirt to its own volunteer would dress only 1 person.

### Brute force

Try every way of sharing each size's shirts. The number of ways grows with the counts, far too many.

### Optimal

Walk the sizes from small to large and keep how many of the previous size are waiting. At size `i`, give shirts to them first, then to size `i`. What is left of size `i` waits, and what was left of `i-1` is lost. Swapping any other choice for this one never dresses fewer people.

## Writing The Solution

Read the input, call `mostDressed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-volunteer-shirts-one-size-run]]

The time complexity is O(k) and the extra space is O(1).

Common mistake: serving the own size first, or carrying old volunteers more than one step.

**Serve first the one whose chances end soonest.**
