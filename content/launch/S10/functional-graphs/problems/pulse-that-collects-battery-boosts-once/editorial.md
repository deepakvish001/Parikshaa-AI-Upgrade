## Problem

**For each test, find how far the pulse travels before it cannot pay for the next line.**

```text
Input     Output
4 3       0 1
2 3 4 2   9 4
3 4 2 5   2 3
2 3 0 4
1 0
1 25
4 2
```

Test 2 starts with 25 units. It takes all batteries of 1, 2, 3 and 4 and ends the first round at 2 with 20 units. One lap costs 11, so one full lap fits, and then two more lines, ending at 4.

## Understand The Problem

- A battery is added when the pulse first stands on the transformer, before it pays.
- The pulse stops at the first line it cannot pay.
- The answer is a count of lines and a transformer number.

> **Note:** Every line costs at least 1 and batteries run out, so every pulse stops.

## Coming Up With The Solution

### Example 1: a self loop behind a short tail

Take to = 2, 2 with costs 4, 3 and batteries 0, 5. Start at 1 with 6. Pay 4, leaving 2, and reach 2. Take 5, giving 7. Now each lap costs 3 and nothing more is added, so two laps fit and 1 unit is left. The pulse travelled 3 lines and stops at 2.

**Why this example?** It shows the change from the first visit, where batteries count, to the loop, where only costs remain.

### Brute force

Move line by line. With 10^15 units a single test can need 10^14 moves. Even if whole laps are skipped, each test still walks up to n lines.

### Optimal

Until the pulse returns to a transformer it has seen, every battery it meets is new. The condition to use line number i is that the running total of w minus b up to it is at most e. A jump of 2^j lines stores its total and the largest running total inside it, and two halves combine as max(left, leftTotal + right). Jump greedily, never past the number of different transformers. If the pulse stops early, done. Otherwise it is on its loop with no batteries left, so divide by the cost of a lap and jump once more with plain costs.

## Writing The Solution

Read the input, call `runPulses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pulse-that-collects-battery-bo-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: testing only the total of a jump, because batteries later in the jump can hide a place where the pulse was already stuck.

**Gains that happen once live in the first rho; after it the walk is periodic.**
