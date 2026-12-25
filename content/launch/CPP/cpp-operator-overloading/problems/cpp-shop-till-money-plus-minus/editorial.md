## Problem

**How do `till + m` and `till - m` get a meaning for a type you made yourself?**

```text
Input     Output
3         40.50
+ 40 50   53.25
+ 12 75   33.25
- 20 0
```

The till starts at zero, goes to 40.50 and 53.25 with the two sales, and drops to 33.25 with the return.

## Understand The Problem

- All money is held in paise as one `long long`, so no carrying is needed.
- `a - b` can be negative, and `-2.05` is a correct till.

> **Note:** the operators do not change `a` or `b`; they give back a new value.

## Coming Up With The Solution

### Example 1: a till that dips below zero

Start at 0. A sale of 3.00 runs `till + m` and gives 300 paise. A return of 4.50 runs `till - m`, which gives 300 - 450 = -150, printed as `-1.50`. A sale of 1.50 gives 0 again.

**Why this example?** it uses both operators and crosses zero, where a swapped subtraction shows at once.

### Brute force

Store all entries and after each one add them from the beginning. With 2000 entries that is about two million additions, and the answer is the same as keeping one running total.

### Optimal

The compiler reads `till + m` as `operator+(till, m)`. So you only write that function. It takes both values by `const` reference, because it must not change them, and returns a new `Money` by value, because the sum is a new thing that lives nowhere yet. `operator-` is the same with a minus sign.

## Writing The Solution

Make one `Money`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: writing `b.paise - a.paise`; addition does not care about the order, subtraction does.

**An operator is just a function whose name is the sign.**
