## Problem

**When should the name you take from `reg.coupons(i)` be a copy, and when the register itself?**

```text
Input     Output
2 3       7
10 4      7
2 1 3     0
1 1 3     11 0
3 2 4 1
```

The question about student 1 works on a copy and answers 7. The meal works on the real number, so it goes from 10 to 7. The gift moves 4 coupons from student 2 to student 1, leaving 11 and 0.

## Understand The Problem

- `reg.coupons(i)` hands out a reference, so the register can be changed through it.
- A question must leave no trace, while a meal and a gift must stay.
- A refused request returns -1 and changes nothing.

> **Note:** the two students of a gift may be one and the same.

## Coming Up With The Solution

### Example 1: a gift to yourself

Say a student has 9 coupons and gives 4 to herself. With `auto& from` and `auto& to`, both names mean the same number. `from -= 4` makes it 5, `to += 4` makes it 9 again. With two copies taken first, both hold 9; writing back 5 and then 13 would invent 4 coupons.

**Why this example?** the same two lines of arithmetic are right with references and wrong with copies.

### Brute force

Write `reg.coupons(i)` out in full every time. It is correct and costs the same, one step per request, but the lines are long and a question still needs a number of its own.

### Optimal

Even when a function returns `int&`, `auto v = ...` deduces `int` and makes a copy. That is what a question wants. A meal and a gift need `auto&`, which keeps the reference. Check the balance once, before anything changes. Every request then takes a fixed number of steps.

## Writing The Solution

Read the input, call `handle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: writing `auto` for the meal. It compiles, returns the right number, and the register stays as it was, so the error shows only later.

**Plain `auto` copies; if you mean the original, say `auto&`.**
