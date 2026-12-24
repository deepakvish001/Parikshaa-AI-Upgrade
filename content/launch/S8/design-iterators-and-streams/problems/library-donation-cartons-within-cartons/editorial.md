## Problem

**Read the books of nested cartons in order, and allow the rest of the current carton to be thrown away.**

```text
Input      Output
3 5        10
2 -2 40    1
2 10 -3    40
1 20       -1
next       0
skip
next
next
has_next
```

Book 10 comes first. The next book is in carton 3, which is skipped. Then 40 is read and the donation is finished.

## Understand The Problem

- A carton is finished completely before the thing after it.
- `skip` means the carton directly holding the next book.
- Empty cartons hold no book and must not count.

> **Note:** Every carton is opened and closed at most once.

## Coming Up With The Solution

### Example 1: an empty carton in front

Carton 1 holds carton 2 and book 7, and carton 2 is empty. Ask for the next book: carton 2 is opened, found finished, closed, and 7 is reached.

**Why this example?** It shows why has_next must move forward and cannot just look at the pile.

### Brute force

Unpack all books into a list with the cartons around each, and filter the list on every skip. A skip then costs the whole list, and deep nesting makes the chains huge.

### Optimal

Keep a stack of open cartons with the position in each. A helper closes finished cartons and opens child cartons until the top frame points at a book. `has_next` is that helper, `next` reads the book, and `skip` pops the frame. Nothing is unpacked early, so throwing a carton away is one pop.

## Writing The Solution

Make one `CartonReader`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:library-donation-cartons-withi-run]]

The time complexity is O(total + q) in all and the extra space is O(m).

Common mistake: popping in skip before moving to the next book.

**Open a nested list only when you reach it, and discarding it becomes free.**
