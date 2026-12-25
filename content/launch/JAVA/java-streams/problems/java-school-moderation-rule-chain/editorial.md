## Problem

**Which single rule equals all the moderation rules applied in order?**

```text
Input   Output
2 2     56 16
2 3
5 1
4 0
```

The two rules give `5 * (2s + 3) + 1`, which is `10s + 16`. For `s = 4` that is 56 and for `s = 0` it is 16.

## Understand The Problem

- Order matters: adding then doubling differs from doubling then adding.
- All values are taken modulo 1000000007.

> **Note:** `m` can be zero, and then the answer is the rule `(1, 0)`.

## Coming Up With The Solution

### Example 1: three small rules

Start with `(1, 0)`. After rule `(1, 2)` we hold `(1, 2)`. After `(3, 0)` we hold `(3, 6)`. After `(1, 4)` we hold `(3, 10)`. For score 5 that is 25, and step by step 5, 7, 21, 25 agrees.

**Why this example?** it mixes adding and multiplying, so a wrong order shows.

### Brute force

Run every score through all the rules. With 40000 rules and 40000 students that is 1.6 thousand million steps, far over the time limit.

### Optimal

Doing `(a, b)` and then `(c, d)` gives `c*a*s + c*b + d`, which is again a rule `(c*a, c*b + d)`. So the rules can be folded into one. `reduce` starts from the identity `(1, 0)` and combines the running rule with the next one. This combining is associative, as `reduce` requires, though not commutative. After that each student costs one multiplication and one addition. Both numbers stay below the modulus, so their product fits in a `long`.

## Writing The Solution

Read the input, call `mergeRules`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + q) and the extra space is O(m + q).

Common mistake: swapping `first` and `next`, or starting from `(0, 0)`, which turns every score into a constant.

**Fold the work once, then answer each question in one step.**
