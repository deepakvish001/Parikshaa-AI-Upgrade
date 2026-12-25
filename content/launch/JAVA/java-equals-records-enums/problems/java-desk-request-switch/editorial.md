## Problem

**How do you turn each kind of `Request` into the new number of books and the charge?**

```text
Input      Output
2 1 5      1 0
ISSUE 1    NO
ISSUE 1    1 5
RENEW 1    0 200
LOST 1     NO
RETURN 1   205
```

The first issue gives `1 0`. The second is refused because the limit is 1. Renewing costs 5, losing the book costs 200 and leaves none, so the return is refused. The total is 205.

## Understand The Problem

- `ISSUE` looks at the limit; the other three need a book in hand.
- A refused request returns `null` and changes nothing.

> **Note:** `LOST` removes the book and also charges, while `RENEW` charges and keeps it.

## Coming Up With The Solution

### Example 1: a member with a limit of two

Start with 0 books and limit 2. `ISSUE` gives `{1, 0}`, another `ISSUE` gives `{2, 0}`, a third returns `null` because 2 is not less than 2. `LOST` gives `{1, 200}`, then `RENEW` gives `{1, 5}`.

**Why this example?** it passes the limit once and uses three different cases.

### Brute force

Write `if (request == Request.ISSUE)` and so on, one test after another. It works, but the conditions get long and it is easy to forget the check in one branch.

### Optimal

Use `switch (request)`. A case label of an enum is written without the enum's name: `case ISSUE:`, not `case Request.ISSUE:`. Each case checks its condition and returns a new two-number array or `null`. Because every case returns, control cannot fall into the next one. A `default` that returns `null` keeps the compiler satisfied, since a method must return on every path. Each request takes a fixed amount of work, so ten thousand requests are instant.

## Writing The Solution

Read the input, call `apply`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(m).

Common mistake: forgetting `return` or `break`, so one case runs into the next and a renewal is treated like a lost book.

**One constant, one case, one clear exit.**
