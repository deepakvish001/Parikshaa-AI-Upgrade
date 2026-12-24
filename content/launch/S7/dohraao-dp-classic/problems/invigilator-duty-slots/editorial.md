## Problem

**Earn the most from the duty slots without a morning right after an evening.**

```text
Input     Output
4         24
5 9 1 6
8 2 7 3
```

Mornings on days 1 and 2, then evenings on days 3 and 4, pay 5 + 9 + 7 + 3 = 24. Starting with the evening of 8 would lose the morning of 9.

## Understand The Problem

- Each day has three choices.
- Only the pair "evening, then morning" is banned.
- Evening after evening is allowed.

> **Note:** Choosing the larger slot each day can break the rule.

## Coming Up With The Solution

### Example 1: a tempting evening

Take 2 days with mornings 2, 8 and evenings 6, 1. Evening 6 then morning 8 is banned. The choices are 6 + 1 = 7 or 2 + 8 = 10. The answer is 10.

**Why this example?** The big evening on day 1 looks good but costs the big morning.

### Brute force

Try all three choices on every day. That is 3^100000 plans, far beyond any computer.

### Optimal

The only thing from the past that limits today is whether yesterday ended with an evening. Keep `free`, the best total when it did not, and `late`, the best when it did. A new day without an evening is the larger of resting after anything, or a morning after `free`. A new evening can follow anything. Answer the larger of the two.

## Writing The Solution

Read the input, call `bestPay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:invigilator-duty-slots-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: blocking the evening after an evening too.

**Store one best value for each situation that changes what you may do next.**
