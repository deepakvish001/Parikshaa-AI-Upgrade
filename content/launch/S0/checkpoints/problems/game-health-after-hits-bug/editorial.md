## Problem

**Fix a game program that works out the hero's remaining health wrongly.**

```text
Input      Output
100 3 10   Health left: 70
```

The hero starts with 100. Three hits of 10 take 30 away, so 70 is left.

## Understand The Problem

- The first number is the health at the start.
- The second is how many times the hero is hit.
- The third is the damage of one hit.

> **Note:** The hits never take more than the health, so the answer is never below 0.

## Coming Up With The Solution

### Example 1: a weak enemy

Say the input is `50 2 5`. Two hits of 5 take 10 away, so 40 is left. The buggy program first does 50 minus 2, which is 48, and then multiplies by 5 to get 240. Health cannot grow from a hit, so the sum is wrong.

**Why this example?** The wrong answer is larger than the starting health, which makes the bug easy to notice.

### Brute force

Start with the health and subtract the damage once for every hit. With at most 20 hits it is quick and it is a good way to check your answer.

### Optimal

The total damage is `hits * damage`, and the health left is `health - hits * damage`. The starter has brackets around `health - hits`, so that part is done first. Remove those brackets. Multiplication then happens before subtraction, which is what we want.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:game-health-after-hits-bug-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: adding new brackets in another wrong place. Check your fixed line with a case that has no hits.

**Brackets decide what happens first.**
