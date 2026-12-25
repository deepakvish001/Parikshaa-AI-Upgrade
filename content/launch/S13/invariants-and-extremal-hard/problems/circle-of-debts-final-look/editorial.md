## Problem

**Find how many moves the coach makes and the cards at the end.**

```text
Input        Output
5            3
2 2 -3 1 5   1 1 0 2 3
```

The prefix sums are 2, 4, 1, 2, 7. The first 2 stands before the 1, and the 4 stands before the 1 and the second 2, so there are 3 wrong pairs and 3 moves. The sorted endless list ..., 0, 1, 2, 2, 4, 7, 8, ... gives the cards 1, 1, 0, 2, 3.

## Understand The Problem

- The children sit in a circle, so child 1 and child `n` are neighbours.
- The final cards are never negative, and their sum is the sum at the start.
- The number of moves can pass 10^17, so use 64-bit numbers.

> **Note:** The sum of the cards never changes, because a move adds `2v` to the neighbours and takes `2v` away from the child.

## Coming Up With The Solution

### Example 1: one large debt

Take the cards -3, 2, 2. The prefix sums are -3, -1, 1 and S = 1. The values -3 and -1 differ by 2, but -3 stands first: 2 - 1 = 1 wrong pair. So do -1 and 1. The values -3 and 1 give 4 - 1 = 3. The coach makes 5 moves. All remainders are 0, so the endless sorted list has every value three times.

**Why this example?** Pairs that look right in one round are wrong with the values of a later round.

### Brute force

Play the moves. With numbers up to 10^4 and 10^5 children there can be more than 10^17 moves.

### Optimal

A move on child i swaps the prefix sums P_{i-1} and P_i. Child 1 also works if we go round and round: P_{j+n} = P_j + S. A negative card means a bigger value stands just before a smaller one, so each move removes exactly one wrong pair per round. For values B > b there are ceil((B - b) / S) wrong pairs, one less if b stands first. With P = qS + r this is the difference of the q plus 1 if r of B is larger. Sorting and a Fenwick tree add this up. The sorted list keeps the balance: its value at place j is found from j plus the sum of all q.

## Writing The Solution

Read the input, call `lastCircle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:circle-of-debts-final-look-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: starting the final list at the smallest remainder without the shift.

**Look for a sum or difference in which a strange move is only a swap.**
