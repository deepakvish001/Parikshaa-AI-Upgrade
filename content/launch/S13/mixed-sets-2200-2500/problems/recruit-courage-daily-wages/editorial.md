## Problem

**For each question, follow a recruit from day l to day r and give the sum of his courage after each day.**

```text
Input     Output
4 4       26
9 9 2 9   5
4 3 1 5   7
1 4       4
2 3
3 4
1 1
```

The recruit of day 1 has courage 4, 7, 6 and 9 in the evenings, which gives 26 coins. The recruit of day 3 has 1 and 6, which gives 7.

## Understand The Problem

- Courage starts at 0 on the morning of day `l`.
- It never jumps over the level of the day.
- The coins depend on the courage after the drill.

> **Note:** All recruits on duty get the same level and the same step. Only their courage differs.

## Coming Up With The Solution

### Example 1: nobody near the level

The levels are 20, 20, 10 and the steps 20, 3, 2. After day 2 the first recruit has 20 and the second has 3. On day 3 the level is 10. The first falls to 18, the second rises to 5, and a new one gets 2.

**Why this example?** On this day the middle block is empty. The front goes down, the back goes up, and nobody stops at the level.

### Brute force

Follow each recruit alone. With 30000 questions of about 60000 days this is over a billion steps.

### Optimal

Put a recruit on every joining day. A recruit with less courage never gets past one with more, and equal ones stay equal. A newcomer has 0, so courage never rises along the joining days. On a day, those above `aim + step` lose `step`, those below `aim − step` gain `step`, and the block between gets exactly `aim`. Keep the differences in a Fenwick tree and find the block ends by a descent. A difference inside the middle block becomes 0 for ever, so all clearing takes n steps in total. A second tree stores each change times its day. Then the coins up to day `r` are `(r + 1) · courage` minus that second sum.

## Writing The Solution

Read the input, call `totalWages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:recruit-courage-daily-wages-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: moving the block ends but leaving old differences inside the middle block.

**When a rule keeps the order, move all starting points together as blocks.**
