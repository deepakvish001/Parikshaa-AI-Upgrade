## Problem

**How do you write rules where each one changes its parent's answer?**

```text
Input   Output
2 2     12 17
1 3     48 53
3 2     total 70
1 4
2 4
```

The first book uses the plain rule, the second adds 40 to it. Each bill has 5 more.

## Understand The Problem

- `bill` is not virtual, but it calls `fine`, which is.
- All calls go through a `LoanRule` pointer.

> **Note:** the paper charge belongs to `bill` only, so no rule adds it.

## Coming Up With The Solution

### Example 1: an atlas two days late

Take rate 6 and 2 days. `bill` asks `fine`, and the object is an `AtlasRule`, so its version runs. It asks `RareRule::fine`, which asks `LoanRule::fine` and gets 12, then adds 40 for 52. The atlas doubles that to 104. `bill` adds 5 and returns 109.

**Why this example?** one call went up two levels and came back with a changed value at each.

### Brute force

Write the full formula in every class: the atlas would repeat the rate, the days, the 40 and the zero case. It works until the library changes the 40 in one place and not in the other.

### Optimal

Mark each function `override`, and start from the parent's answer with `Parent::fine(days)`. The child halves it, rounding down after the multiplication. The rare rule adds 40 only when the book is late. The atlas rule doubles what the rare rule says, so it inherits the zero case for free. `using LoanRule::LoanRule;` takes over the constructor, and `protected` keeps `rate` open to the children.

## Writing The Solution

Make one `AtlasRule`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: calling the grandparent from the atlas rule, which silently drops the 40, or halving the rate before multiplying.

**Ask your parent first, then change only what is different.**
