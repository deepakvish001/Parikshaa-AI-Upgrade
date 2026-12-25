## Problem

**How do you write a table of allowed moves so that nothing else can happen?**

```text
Input       Output
2 5         Lent
1 Lend      Reserved
1 Reserve   Waiting
1 Return    refused
2 Return    Lent
1 Lend      1 1 0 0 0
```

Book 1 goes Lent, Reserved, Waiting and Lent. Book 2 is on the shelf, so returning it is refused.

## Understand The Problem

- `Reserved` still means the book is outside; `Waiting` means it is at the counter.
- A refused action changes nothing.

> **Note:** `act` takes the state by reference, so assigning to `s` changes the book.

## Coming Up With The Solution

### Example 1: a book that is waited for

Start at `Shelf`. `Reserve` moves it to `Waiting`. `Return` has no row there, so it is refused. `Lend` moves it to `Lent`, `Reserve` to `Reserved`, `Return` to `Waiting`, and `Report` to `Lost`.

**Why this example?** it visits almost every row and one missing row.

### Brute force

Write one `if` for each row, checking state and action each time. It is correct, but eight long lines are easy to mistype and hard to compare with the table.

### Optimal

Scoped enums give each state and action a name that cannot be mixed up with a number or with the other type. `Report` behaves the same in four states, so test it first and refuse it only for `Lost`. Then `switch` on the current state; inside each case allow the listed actions, assign the new state and return `true`. Every other path reaches `return false` with `s` unchanged.

## Writing The Solution

Read the input, call `act`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: forgetting `break`: control falls into the next case, and a book gets a move that belongs to another state.

**Write the table once as a `switch`, and let everything else be refused at the end.**
