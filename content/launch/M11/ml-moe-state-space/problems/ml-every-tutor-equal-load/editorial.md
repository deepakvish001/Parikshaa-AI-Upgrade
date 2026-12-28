## Problem

**Give every question one tutor, at most `cap` for each tutor, with the largest total score.**

```text
Input   Output
1       1 0 0
3 2 2
5 4
6 1
9 2
```

Tutor 0 is everybody's favourite but has two places. The question that loses least by leaving is question 0, so it goes to tutor 1.

## Understand The Problem

- Every question must be seated, even with a negative score.
- Different answers can share the largest total; any of them is right.
- `E` is tiny and `n` is not: the work per question should depend mostly on `E`.

> **Note:** This layer forces equal loads and needs neither a penalty nor dropped tokens.

## Coming Up With The Solution

### Example 1: a chain of two pushes

Three tutors with one place each. Q1 scores 9, 8, 0 and takes tutor 0. Q2 scores 7, 8, 6 and takes tutor 1. Q3 scores 10, 2, 1. Taking the free tutor 2 adds only 1. Instead it takes tutor 0 for 10, Q1 moves to tutor 1 and loses 1, Q2 moves to tutor 2 and loses 2: 7 more. The total is 17 + 7 = 24.

**Why this example?** No single push helps as much: pushing Q1 straight to tutor 2 loses 9.

### Brute force

Try all assignments, or keep the best total for every list of loads. With 8 tutors and 250 places each there are far too many lists.

### Optimal

Keep the best seating of the questions so far. For tutors p and e let `move[p, e]` be the smallest loss when one question of p goes to e. The arrival reaches tutor e at cost `-S[q, e]`, and chains add `move` costs, so relax over all pairs until nothing gets cheaper. End at the cheapest tutor with a free place, carry out the chain backwards, and rebuild `move` only for the tutors on it. A best seating plus a cheapest chain is a best seating again.

## Writing The Solution

Read the input, call `best_seats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n (E^3 + n E)) and the extra space is O(n + E^2).

Common mistake: Allowing one push only. When the middle tutors are full as well, the gain sits at the end of a longer chain.

**Many items, few places to go: search among the places.**
