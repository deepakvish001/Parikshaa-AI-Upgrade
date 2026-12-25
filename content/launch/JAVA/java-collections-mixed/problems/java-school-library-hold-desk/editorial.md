## Problem

**Which collections run a lending desk with waiting lines and a limit for each pupil?**

```text
Input         Output
7             shelf
c maths       got
b om maths    wait
b uma maths   1 uma
w maths       uma
r om maths    maths
l uma         no
r om maths
```

`uma` is first in the line, so the returned copy goes to her. After that `om` holds nothing.

## Understand The Problem

- A place is used by a book held or a wait, so moving from line to book changes nothing.
- A free copy and a waiting pupil never exist together for one title.

> **Note:** Every rule changes more than one collection.

## Coming Up With The Solution

### Example 1: line to book

`tia` asks for `art` with no copy: she waits, one place used. A copy arrives: `tia` leaves the line, `art` joins her books, still one place used. She returns it: the book leaves, the place is freed, and the copy stays on the shelf.

**Why this example?** each step shows which collections must change together.

### Brute force

Keep each line as an `ArrayList`. Checking whether a pupil already waits walks the whole line; with 30000 waiting and 30000 requests it is far too slow.

### Optimal

Four maps: free copies by title, a `LinkedHashSet` line by title, a `TreeSet` of books by member, and used places by member. The set line finds, removes and serves the first pupil in O(1). `books` returns `List.copyOf`, already in alphabetical order and safe from later changes.

## Writing The Solution

Make one `Desk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: counting a new place when a waiting pupil is served, so the pupil is blocked too early.

**Choose each collection by the question it must answer fast.**
