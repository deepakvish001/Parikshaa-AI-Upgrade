## Problem

**How do you turn each written mark into runs, and a count into a letter?**

```text
Input   Output
4b.W1   2 D
```

The marks `4b.W1` add 4, 2, 0, -5 and 1. The sum is 2. The balls with `4`, `b` and `1` added more than 0, so the count is 3 and the badge is three letters after `A`, which is `D`.

## Understand The Problem

- Each character of the input is one ball.
- The character `'0'` is not the number 0; inside the computer it has its own code.
- The badge repeats after `Z`.

> **Note:** letters and digits each sit next to each other in order, so a difference gives a position.

## Coming Up With The Solution

### Example 1: a short over

Take the marks `c7W`. For `c`, `'c' - 'a'` is 2, and one more gives 3 runs. For `7`, `'7' - '0'` is 7 runs. For `W` the value is -5. The total is 5. Two balls scored, so the badge is `'A' + 2`, which is `C`.

**Why this example?** it uses a letter, a digit and a wicket, the three kinds of work.

### Brute force

Write one `if` for every possible mark, or keep a long table and search it. It gives the right answer, but it is 38 cases to type and one typing slip is hard to see.

### Optimal

A `char` is a small whole number, so you can compare it and subtract from it. Check which group the mark is in with `>=` and `<=`. Inside a group, subtract the first character. For the badge do the reverse: add the remainder of the count by 26 to `'A'`. The work is one step for every ball.

## Writing The Solution

Read the input, call `mark_runs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the `+ 1` for letters, so that `a` is worth nothing, or adding the whole count to `'A'` and printing symbols after `Z`.

**Characters are numbers: subtract the first one to get a position, add to it to get a letter back.**
