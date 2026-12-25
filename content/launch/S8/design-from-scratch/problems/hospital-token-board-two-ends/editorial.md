## Problem

**Keep a row of at most k tokens that changes at both ends and knows its sum.**

```text
Input         Output
7 3           -1
pushright 5   -1
pushright 8   -1
pushleft 2    15
total         2
pushright 9   5
popleft       17
total
```

The row is 2 5 8 with sum 15. The push of 9 removes 2 from the left. Then 5 is popped, so 8 and 9 give 17.

## Understand The Problem

- A push on a full board removes the token at the opposite end.
- Pushes return the removed token or `-1`.
- The sum can reach 10^14.

> **Note:** In a design round, ask what a full container does. Refusing and overwriting are both fair, but they differ.

## Coming Up With The Solution

### Example 1: a board of two places

Take 2 places. Push 4 on the right and 6 on the left: the row is 6 4. Now push 1 on the right. The board is full, so 6 leaves from the left, and the row is 4 1 with sum 5.

**Why this example?** The token that leaves is on the side you did not push, which is easy to get backwards.

### Brute force

Use a list, shift it for each end change and add all tokens for each total. With 100000 places that is billions of steps.

### Optimal

Store the tokens in a ring with `head` and `held`. A push on the left steps `head` back by one; a push on the right writes after the last token. Pops do the reverse. A full push first pops the other end, so there is one place where tokens leave. Change the sum on every entry and exit, and keep it in 64 bits.

## Writing The Solution

Make one `TokenBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:hospital-token-board-two-ends-run]]

The time complexity is O(1) for each operation and the extra space is O(k).

Common mistake: keeping the sum in a 32-bit integer.

**Keep an answer up to date instead of computing it again.**
