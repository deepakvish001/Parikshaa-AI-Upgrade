## Problem

**How do you split a small lending system into classes so that two desks never mix their records?**

```text
Input     Output
2 2 4     0 0 1
1 0       3 0 0
1 1 1 1   0 0 1
1 1 2 1   0 0 0
2 1 2 1
1 2 2 1
```

In sample 1 the first request takes the only copy at desk 1, so member 2 is refused with code 3 there but served at desk 2. The return at desk 1 fails, because that desk has no loan for member 2.

## Understand The Problem

- The three refusal codes are tried in order: repeat, limit, no copy.
- A return is judged only by the records of the desk you are standing at.

> **Note:** the limit of three makes each member's list tiny, so a plain search in it is fast.

## Coming Up With The Solution

### Example 1: a return at the wrong desk

Member 1 takes book 7 at desk A. At desk B the list of member 1 is empty, so giving book 7 back there fails and no copy count moves. At desk A the list holds 7, so the same call removes it and adds one copy.

**Why this example?** each desk owns its own members and books.

### Brute force

Keep one list of every loan, with desk, member and book, and count through it for each question. It is simple, but it grows with every issue and every question walks all of it.

### Optimal

Give each idea a class. A book knows its free copies and can lend or take one. A member keeps the numbers of at most three books. A desk holds a `vector` of each and applies the rules in order, changing both objects only when all checks pass. Two `Desk` objects then have two separate sets.

## Writing The Solution

Make one `Desk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(b + m).

Common mistake: making a list `static`, which silently joins the two desks.

**Let each class look after its own data, and let one owner coordinate them.**
