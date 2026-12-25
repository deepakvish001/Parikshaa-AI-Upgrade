## Problem

**Seat the members in two halls so that nobody has more rivals nearby than they accept.**

```text
Input     Output
4 2       BABA
0 0 0 0
0 0 0 0
1 2
3 4
```

With all limits 0, rivals must be apart, and BABA separates both pairs.

## Understand The Problem

- A limit counts only rivals in the member's own hall.
- The promise a + b ≥ rivals − 1 is what makes a seating exist.
- Any valid seating is accepted.

> **Note:** Seating in one pass fails, because a rival seated later can upset an earlier member.

## Coming Up With The Solution

### Example 1: a chain of three

Take rivalries 1-2 and 2-3 with every a = 0 and b = 1. All start in A, and all are unhappy. Move 1 to B: it has no rival there. Member 2 still sees 3, so move 2 to B: it sees 1, and b = 1 allows that. Now member 3 is alone in A. Everyone is happy.

**Why this example?** It shows a move that helps one member and changes others, yet the process still ends.

### Brute force

Try all 2^n seatings. It is hopeless beyond about 25 members.

### Optimal

If a member in A has at least a + 1 rivals in A, then in B they would have at most r − a − 1 ≤ b. So move them and they are fine. Look at (number of rivalries inside a hall) minus (sum of the limits everyone has in their current hall). One move lowers it by at least 1, and it cannot fall for ever. Keep the unhappy members in a queue and update the counts of the neighbours.

## Writing The Solution

Read the input, call `splitHalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-halls-with-rival-limits-run]]

The time complexity is O(m · max degree) worst case, close to O(n + m) in practice and the extra space is O(n + m).

Common mistake: Stopping after one round, although a move can make a neighbour unhappy.

**When every bad spot has a fix that lowers one global number, just keep fixing.**
