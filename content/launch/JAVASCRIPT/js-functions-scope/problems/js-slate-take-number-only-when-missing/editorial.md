## Problem

**How can a function ask for a number only in the calls where no number was passed?**

```text
Input   Output
3       7/1 take=1
1 1 7   7/2 take=2
1 1 7   7/1 take=1
2 1 7   2 1
```

All three calls pass only the scene. Unit 1 asks twice for scene 7 and gets 1 and 2; unit 2 has its own count and gets 1.

## Understand The Problem

- Asking is a side effect: each call of `nextTake` uses up a number, so one useless call changes later answers.
- `0` and `null` are real values the caller chose.

> **Note:** the label uses the take after its default, not the raw argument.

## Coming Up With The Solution

### Example 1: a retake between two new takes

Call `slate(3)` on a fresh unit: the take is missing, so `nextTake(3)` runs and gives 1; the label becomes `3/1`. Now `slate(3, 1)`: the take is there, the default is skipped, nothing is used up. Then `slate(3)` asks again and gets 2, not 3.

**Why this example?** the middle call shows that a skipped default has no effect at all.

### Brute force

Look at `arguments.length` and test each value with `if`. It costs the same, a constant time per call, but it is long and it is easy to forget the explicit `undefined`, which counts as an argument.

### Optimal

Put the work in the parameter list: `take = nextTake(scene)` and then a label built from `scene` and `take`. JavaScript evaluates a default at the time of the call, from left to right, and only when the value is `undefined`. So the question is asked exactly when it should be, and the second default already sees the finished take. Each call takes constant time.

## Writing The Solution

Read the input, call `makeSlate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `take || nextTake(scene)`, which throws away a take of 0, or asking first and choosing later, which wastes numbers.

**A default is code that runs at the call, and only when the argument is `undefined`.**
