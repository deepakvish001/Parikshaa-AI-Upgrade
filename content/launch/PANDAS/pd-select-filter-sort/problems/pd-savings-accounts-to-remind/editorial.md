## Problem

**Which accounts outside the closed scheme are either low and idle, or empty?**

```text
Input               Output
1                   101 103
3 child 500 90
101 basic 200 120
102 kisan 900 400
103 senior 0 5
```

In sample 1 account 101 has 200 rupees, less than 500, and was idle 120 days, more than 90. Account 103 has nothing. Account 102 is rich enough.

## Understand The Problem

- The scheme test applies to every letter, the empty ones too.
- "Less than" and "more than" do not include the limit.
- An empty account needs no idle days.

> **Note:** one rule sits in front of an "or", so it needs brackets around the "or".

## Coming Up With The Solution

### Example 1: three village accounts

Take closed scheme senior, minimum 50 and idle limit 7. Account one is senior with nothing. Account two is basic with 40 and 7 idle days. Account three is basic with 40 and 8 idle days. The first is dropped by its scheme. The second is not idle for more than 7 days. Only the third gets a letter.

**Why this example?** it has one row for the scheme rule, one for the edge of the limit and one that passes.

### Brute force

Loop over the accounts and use `if`, skipping the closed scheme first. It is right and easy to read, only longer.

### Optimal

`query` reads the condition as a string. Column names are written bare, a name with a space goes between backticks, and `@` fetches a variable of the function. Words `and`, `or` work inside the string. Put the two letter cases in one pair of brackets and join the scheme test with `and`.

## Writing The Solution

Read the input, call `accounts_to_remind`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: leaving out the outer brackets, so that `or balance == 0` escapes the scheme test, since `and` binds first.

**In a mixed rule, write the brackets even when you think you know the order.**
