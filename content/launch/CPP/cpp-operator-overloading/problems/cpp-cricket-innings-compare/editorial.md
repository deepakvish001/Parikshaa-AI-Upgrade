## Problem

**How do you teach `<` and `==` what a better innings is?**

```text
Input   Output
4       better no
30 20   worse no
45 40   same no
12 10   best 2
45 40
```

Innings 2 is better than innings 1 by runs, innings 3 is worse, and innings 4 is the same as innings 2.

## Understand The Problem

- More runs is better, however many balls it took.
- With equal runs, fewer balls is better.

> **Note:** the best changes only when the new one is better, so ties keep the earlier one.

## Coming Up With The Solution

### Example 1: two innings with the same runs

Take 18 from 12 balls as the best, then 18 from 9. The runs are equal, so the balls decide: `best < cur` asks whether 12 > 9, which is true. The new one is better. It is not equal to the first, because the balls differ.

**Why this example?** here `<` and `==` both have to look at the second field.

### Brute force

Before each innings, search all earlier ones for the best. That is about two million comparisons for 2000 innings, for something one variable can remember.

### Optimal

`a < b` becomes a call of `operator<`. Compare runs first; if they differ, that settles it. Otherwise the one with more balls is the smaller. `operator==` needs both fields equal. Both take `const` references, since comparing must change nothing.

## Writing The Solution

Make one `Innings`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: joining the two tests with `||`; then both `a < b` and `b < a` can be true.

**Ties are broken by the next field, and only ties.**
