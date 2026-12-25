## Problem

**Find a setting of two dials that the button does not change, with at most 900 presses.**

```text
Input     Output
7 4       6 6
1 3 2 5
2 5 6 5
5 5 6 6
7 1 7 2
```

From `(6, 6)` three rules apply. They ask for at most 6 on the left and 6 on the right, so the box shows `6 6` again.

## Understand The Problem

- One press tells you both new numbers for one setting.
- Turning a dial up never makes a new number smaller.
- Any resting setting is accepted.

> **Note:** Each call of `ask` starts from the setting you give. The presses do not follow each other.

## Coming Up With The Solution

### Example 1: following the box

Let the box show `x + 1` and `y + 1` for every setting below 1000, and 1000 at the top. If you press again and again from `1 1`, you gain one step each time and need 999 presses.

**Why this example?** It is the natural first try, and it is always right but far too slow.

### Brute force

Try every setting. With `n` equal to 10^9 there are 10^18 of them.

### Optimal

Hold the right dial at the middle `y`. Bisect the left dial: if the new number is larger than `x`, a number above `x` rests in this row, otherwise one below. After about 30 presses some `x` rests. Now look at the right dial. If it goes up, take any setting with both dials at least `x` and at least `y`: by the promise its new numbers are also at least `x` and more than `y`. So this corner never sends you out, and a resting setting lies in it. Raise both lower ends. If the right dial goes down, use the other corner. The range of the right dial halves each time: 30 · 30 presses.

## Writing The Solution

Read the input, call `findResting`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-dial-toy-resting-setting-run]]

The time complexity is O(log² n) presses and the extra space is O(1).

Common mistake: raising the lower end of the left dial after a step up, but forgetting its upper end after a step down. A later row may then rest outside the corner and lead you the wrong way.

**When an increasing map pushes up at one point, everything above that point stays above.**
