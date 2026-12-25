## Problem

**How do you make a small bank safe when two clerks and an auditor work on one book at the same time?**

```text
Input              Output
3 2                ok ok
100 40 0           yes ok
D 1 50 | D 2 10    book: 80 55 70
T 1 3 70 | D 2 5
```

In round 1 the deposits go to different accounts, so they do not disturb each other. In round 2 account 1 holds 150, which covers the transfer of 70.

## Understand The Problem

- The first request of a round is already in the middle of its work when the second starts.
- A transfer makes two writes; between them the book holds less money than it should.
- A refused transfer changes nothing.

> **Note:** the lock protects the whole book, not one method.

## Coming Up With The Solution

### Example 1: two withdrawals from one account

Account 1 holds 80 and two clerks move 50 each. Without a lock both read 80, both say yes, and 100 leaves an account of 80. With one lock the second clerk waits, then reads 30 and answers no.

**Why this example?** the check and the write must not be separated.

### Brute force

Serving one request at a time all day is correct, but the class itself must give that promise, not the people calling it. Locking only the writes is not enough, because the decision was made on an old reading.

### Optimal

Mark all three methods `synchronized`. They then lock the same object, so only one of them runs at a time. A transfer reads the balance, decides and makes both writes inside that one lock. An audit can start only before or after a transfer, never in between. The cost of each request is at most `n` reads.

## Writing The Solution

Make one `PostBank`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) a request and the extra space is O(1).

Common mistake: leaving `audit` without the lock because it changes nothing. A reader needs the lock too, or it sees a half-finished change.

**Data is safe only when every method that touches it takes the same lock.**
