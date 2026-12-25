## Problem

**Find the k-th minute at which the bus stands at the door and the counter is open.**

```text
Input       Output
4 2 6 3 6   20
```

With a = 4, u = 2, b = 6, v = 3 one round has 12 minutes. Its lucky minutes are 0, 1 and 8, so the 6th one is 12 + 8 = 20.

## Understand The Problem

- The bus is there when `t mod a < u`, and the counter is open when `t mod b < v`.
- The answer can be close to 10^18, so it needs 64 bits.
- Minute `0` is always lucky, so a round never has zero lucky minutes.

> **Note:** The cycles are up to 10^6, but the two of them together repeat only after their lcm, which can be 10^12.

## Coming Up With The Solution

### Example 1: a counter that opens every third minute

Take a = 2, u = 1, b = 3, v = 1. The bus is there at even minutes and the counter at minutes 0, 3, 6, 9. The round is 6 minutes and has 1 lucky minute. So the 3rd lucky minute is 2 full rounds later, at minute 12.

**Why this example?** It shows that full rounds can be skipped with one division.

### Brute force

Try minute after minute and count the lucky ones. The answer can be near 10^18, so this never finishes.

### Optimal

Both cycles start together again after L = lcm(a, b) minutes. In one round the bus comes b / gcd(a, b) times, at most 10^6 times. The open minutes before x are x / b full blocks times v, plus min(x mod b, v). So each stay is counted with one subtraction. Sum them to get the total of a round. Skip (k - 1) / total rounds. Walk the stays again to find the one with the minute that is left.

## Writing The Solution

Read the input, call `luckyMinute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shuttle-door-and-snack-counter-run]]

The time complexity is O(b / gcd(a, b) + log a) and the extra space is O(1).

Common mistake: using k instead of k - 1 in the division, and keeping the round length in a 32-bit number.

**When two cycles repeat, count one full round and jump.**
