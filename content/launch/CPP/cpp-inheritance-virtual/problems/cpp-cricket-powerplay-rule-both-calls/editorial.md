## Problem

**How do you change one overload in a child without losing the other one?**

```text
Input   Output
3       6
1 6 1   12
2 4 3   12
3 6 1   total 30
```

The first two calls use the plain rule. The third is a six on the powerplay object, so it counts as 12.

## Understand The Problem

- `award(runs, times)` in the base calls `award(runs)`, and that call is virtual.
- Both forms are also called directly on a `PowerplayRule` object.

> **Note:** a name declared in a child hides every function of that name in the parent.

## Coming Up With The Solution

### Example 1: one powerplay four, three times

Call `award(4, 3)` on a `PowerplayRule`. With the using line the compiler sees the two-argument function of the base. It runs, and inside it calls `award(4)`. The object is a powerplay rule, so the child answers 8. The result is 8 times 3, which is 24.

**Why this example?** the base code was written before the child existed, and still reached the child's rule.

### Brute force

Copy both functions into the child and put the doubling in each. The answers are right today, but the rule now lives in two places, and a change to one of them is easy to forget.

### Optimal

Override just `award(int)` with exactly the same parameters and `const`, and write `override` so the compiler checks it. Call `RunRule::award(runs)` for the normal points and double them when needed. Add `using RunRule::award;` because declaring `award` in the child would otherwise hide the two-argument form, and the call with two arguments would not compile.

## Writing The Solution

Make one `PowerplayRule`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: changing the parameter type or dropping `const`. That makes a new function, so the base code keeps using the old rule.

**Override the small function, and bring the other names back with `using`.**
