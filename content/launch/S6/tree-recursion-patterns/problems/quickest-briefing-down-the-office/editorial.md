## Problem

**Find the earliest minute by which everyone has heard the rule.**

```text
Input           Output
6               8
1 2 3 -1 -1 5
```

Starting with the junior who has a team gives 8, and starting with the other gives 10, so the answer is 8.

## Understand The Problem

- A number is the talk needed to explain to that person.
- A senior cannot talk to two juniors together.
- A junior starts only after hearing the full talk.

> **Note:** Both talks of a senior always happen, so only their order changes the result.

## Coming Up With The Solution

### Example 1: a big team behind a short talk

Take `1 1 9 20`. The left junior has a talk of 1 and a team of 20. The right one has a talk of 9 and no team. Left first ends at max(21, 10) = 21. Right first ends at max(9, 30) = 30. So 21.

**Why this example?** The longer talk should not always go first; the team behind it decides.

### Brute force

Try both orders at every senior with two juniors and simulate each plan. The number of plans doubles with each such senior, so it works only for tiny offices.

### Optimal

What happens inside one junior's team does not depend on when it starts. So each team has a fixed time from its start. For juniors with talks x, y and team times a, b, left first ends at max(x + a, x + y + b), and right first at max(y + b, x + y + a). Take the smaller. A missing junior is a talk of 0 and a team of 0, so the same formula works.

## Writing The Solution

Read the input, call `briefingTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:quickest-briefing-down-the-off-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: letting both juniors hear at once, which gives max(x + a, y + b) and is too small.

**Solve the teams first, then only the order is left.**
