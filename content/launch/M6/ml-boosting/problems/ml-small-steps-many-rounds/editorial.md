## Problem

**Find the gap of each leaf after `M` rounds, and the first round after which it is small enough.**

```text
Input         Output
1             4.500000000 -1.562500000
2 0.5 2 2 1   8 3
8 -4
2 6
```

Leaf 1 keeps three quarters of its gap in each round, so 8 becomes 4.5 after two rounds. Leaf 2 has more farms and keeps only five eighths.

## Understand The Problem

- Leaves do not touch each other: each has its own share that stays.
- The sign of the gap never changes, because at most the whole gap goes in a round.
- `need` does not depend on `M`.

> **Note:** With many farms the brake $\lambda$ hardly matters and the leaf moves by almost the full rate. A leaf with one farm moves slowly, so one odd farm cannot pull the model quickly.

## Coming Up With The Solution

### Example 1: one slow leaf

A leaf has 1 farm, gap 10, rate 0.5 and lambda 4. The part that goes is 0.5 · 1 / 5 = 0.1. The gaps are 10, 9, 8.1, 7.29. To come under 1 we need 0.9 to a power of at most 0.1: log 0.1 / log 0.9 = 21.85, so 22 rounds.

**Why this example?** One tenth goes each time, so every step can be checked in the head.

### Brute force

Run every round. With a million million rounds and 20,000 leaves this never ends.

### Optimal

The sum of the gaps is $n g$, so one round removes the part $p = \text{rate} \cdot n / (n + \lambda)$ and leaves $g (1 - p)$. The same happens again, so after `M` rounds $g (1 - p)^M$ is left. Compute it as an exponential of `M` times the log of $1 - p$. For `need`, divide the log of limit over size by the log of $1 - p$ and round up. A closed leaf needs 0, and $p = 1$ needs 1.

## Writing The Solution

Read the input, call `gap_after`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K) and the extra space is O(K).

Common mistake: Taking the log of $1 - p$ after rounding. With $p$ near 0.00000000001, that answer is off by thousands of rounds.

**The same share stays each round, so the rounds become a power.**
