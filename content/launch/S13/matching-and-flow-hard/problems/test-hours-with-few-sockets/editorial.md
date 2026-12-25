## Problem

**Plan all tests in the fewest hours, with at most `k` tests in an hour.**

```text
Input     Output
4 4 5 2   3
1 1       2 2 1 1 3
2 2
3 3
4 4
1 2
```

Five tests and two sockets give at least 3 hours, because two hours hold only 4 tests. The plan `2 2 1 1 3` uses hours 1, 2 and 3 with 2, 2 and 1 tests, so 3 is the answer.

## Understand The Problem

- The busiest chemist or machine needs as many hours as it has tests.
- The sockets need `e / k` hours, rounded up.
- The answer `h` is the larger of these two numbers.

> **Note:** The same pair may come more than once. Each time is a separate test.

## Coming Up With The Solution

### Example 1: a full hour and an hour with room

Take `k = 2`. Hour 1 has the tests A1, B2 and C3, and hour 2 has only A2. The tests A1, A2, B2 form a chain with hours 1, 2, 1. Turn it, and the hours are 2, 1, 2. Now both hours have two tests.

**Why this example?** Test B2 cannot move alone, because machine 2 is busy in hour 2. So its chain turns as a whole. Test C3 is a chain of one test, and turning it would work as well.

### Brute force

Try every hour for every test. Even 30 tests in 5 hours give far too many plans.

### Optimal

Colour the tests with `h` hours. For a new test take a free hour `p` of its chemist and a free hour `q` of its machine. If `p` is busy at the machine, turn the `p`/`q` chain that starts there. Then balance: take an hour with more than `k` tests and one with fewer. Every chain has equal parts or a difference of one, so enough chains have one more test of the full hour. Turn them until one of the hours has exactly `k`.

## Writing The Solution

Read the input, call `planTests`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:test-hours-with-few-sockets-run]]

The time complexity is O(e · (a + b + h) + h · (a + b)) and the extra space is O((a + b) · h).

Common mistake: cutting a full hour into two hours. That uses more hours than `h`, though other hours still have room.

**Two matchings can always be made equal in size by turning alternating chains.**
