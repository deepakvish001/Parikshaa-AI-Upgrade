## Problem

**How do you combine two sets into a new one without touching either?**

```text
Input                      Output
6                          1 asha
list a 3 ravi meena asha   2 ravi meena
list b 2 asha john         end
both c a b
show c
only d a b
show d
```

`asha` is the only common name, and the difference keeps `ravi` and `meena` in the order of the first list.

## Understand The Problem

- Every result is a new set.
- The order of the result is fixed by the statement.

> **Note:** returning an input when the other is empty looks right until someone adds to the result.

## Coming Up With The Solution

### Example 1: an empty second list

Let `a` hold `ravi` and `b` be empty. If `inAny` returns `a` itself, adding `asha` to the result also changes `a`. A copy made with `new Set(a)` stays separate.

**Why this example?** the bug shows only later.

### Brute force

Turn both into arrays and use `filter` with `includes`. It is correct, but `includes` walks the array, so the work grows with the product of the sizes.

### Optimal

`has` answers in constant time on average, and a loop over a set visits names in insertion order. For the union copy `a` and add each of `b`; repeats are ignored and new names go to the end. For the other two loop over `a`, so the order of `a` is kept, and test `b.has`.

## Writing The Solution

Read the input, call `inBoth`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: looping over `b` for the common names, which gives the right names in the wrong order.

**Make a new set, walk one, ask the other.**
