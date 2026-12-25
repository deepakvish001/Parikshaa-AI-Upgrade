## Problem

**Which parameter types make each function change and copy exactly what it should?**

```text
Input   Output
2 4     yes 0
10 5    1 5 1
20 3    3 1
3 1 2   no 1
2 1 4
1 1 2
3 1 2
```

Book 1 has 5 torn pages against 3, so it is worse. The trial shows that 1 would remain after mending 4, but the real book keeps 5, and one copy is counted.

## Understand The Problem

- The copy counter is printed after every request, so a needless copy changes the output.
- A trial must leave the real book as it was.

> **Note:** asking a question about two large objects should never copy them.

## Coming Up With The Solution

### Example 1: a trial then a repair

A book has 8 torn pages. `trial` with `k` 3 receives its own book, mends it to 5 and returns 5; the real one still has 8 and the counter is 1. `repair` with `k` 3 then receives the real book and leaves it with 5. The counter stays 1.

**Why this example?** the same numbers come out, but only one of the two calls changes the library's book.

### Brute force

Pass everything by value and copy results back by hand in `main`. The starter's `main` does not do that, and the counter would give it away.

### Optimal

`repair` takes `Book&`, so it works on the caller's book. `trial` takes `Book`, which makes one copy that it can mend freely, and it may reuse `repair` on it, since a reference to the copy copies nothing more. `worse` takes two const references.

## Writing The Solution

Read the input, call `repair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: taking the books by value in `worse`, which gives right answers and a wrong copy count.

**Pick the parameter type by what the function is allowed to do to the object.**
