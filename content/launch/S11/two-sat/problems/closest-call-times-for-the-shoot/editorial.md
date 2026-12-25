## Problem

**Choose one of two call times for every actor, obey all bans, and make latest minus earliest as small as possible.**

```text
Input     Output
2 1       2
1 10
4 12
1 1 2 1
```

Times 1 and 4 cannot go together, so the plan with 10 and 12 wins with spread 2.

## Understand The Problem

- A ban forbids one pair of choices, not the actors themselves.
- Only the two ends of the chosen times matter.
- No plan at all means the answer is -1.

> **Note:** Minimising the latest time first does not work: the narrowest window can start much later.

## Coming Up With The Solution

### Example 1: a window that is not the first one

Actor A has times 0 and 20, actor B has 9 and 21. Bans allow only (0, 9) and (20, 21). The window that ends first is from 0 to 9, with spread 9. The window from 20 to 21 comes later but has spread 1.

**Why this example?** It shows that we must look at every earliest end, not stop at the first success.

### Brute force

Try all 2^n plans and check every ban. With 300 actors this is impossible.

### Optimal

Fix a window of times. Each option outside it is switched off by an arrow from that choice to its opposite, and every ban gives two arrows. Strongly connected components tell whether a plan exists. A bigger window can only help, so sort all 2n times, move the right end forward, and while the window is feasible record its spread and drop the leftmost time. There are at most 4n checks. Before running a check, make sure every actor has at least one option inside.

## Writing The Solution

Read the input, call `closestCallTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:closest-call-times-for-the-sho-run]]

The time complexity is O(n · (n + m)) and the extra space is O(n + m).

Common mistake: testing every pair of ends. The two ends only move forward, so most pairs never need a test.

**When feasibility grows with a window, two pointers can wrap any checker, even 2-SAT.**
