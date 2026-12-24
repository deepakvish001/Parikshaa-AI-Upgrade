## Problem

**Find the cups of batter for day n, modulo 1000000007.**

```text
Input       Output
6 2 3 2 1   111
```

The first two days are 2 and 3. Each new day is twice the last day plus once the day before it: 8, 19, 46, 111.

## Understand The Problem

- `a` and `b` are the two starting days, the base cases.
- `p` weighs the day before and `q` weighs the day two back.
- Only the remainder modulo 1000000007 is printed.

> **Note:** State: the day number. Transition: p × f(day−1) + q × f(day−2). Base cases: f(1) = a, f(2) = b.

## Coming Up With The Solution

### Example 1: a short plan of five days

Take a = 1, b = 4, p = 1 and q = 3. Day 3 is 4 + 3 × 1 = 7. Day 4 is 7 + 3 × 4 = 19. Day 5 is 19 + 3 × 7 = 40.

**Why this example?** The two weights are different, so mixing them up gives another number at once.

### Brute force

Write the rule as a recursion. Every call makes two more calls, and the same day is solved again and again. Day 40 already takes hundreds of millions of calls, and n can be 100000. A memo array stops the repeats, but a deep recursion can still overflow the stack.

### Optimal

The memo is filled in the order 1, 2, 3, and so on, so write it as a loop. A new day reads only the two days before it, so the whole table shrinks to two variables. Take the remainder after every step to keep the numbers small.

## Writing The Solution

Read the input, call `batterCups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kitchen-batter-two-day-rule-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: taking the remainder only at the end. The numbers overflow long before that in C++ and Java.

**When a state reads only the last two states, keep only those two.**
