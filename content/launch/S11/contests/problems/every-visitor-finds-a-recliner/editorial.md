## Problem

**Count the choices of marks after which all visitors have a recliner.**

```text
Input   Output
3       16
1 2 3
```

With recliners at 1, 2, 3 and three visitors, 16 of the 27 choices leave nobody standing.

## Understand The Problem

- Only how many picks fall at or before each recliner matters.
- The condition is: at least `i` picks at most `p[i]`, for every `i`.
- Marks reach `10^9`, so you cannot loop over marks.

> **Note:** The arrival order changes who sits where, but not whether all sit.

## Coming Up With The Solution

### Example 1: two recliners with a gap

With recliners at 1 and 4 there are 16 choices. A choice is bad only when nobody picks mark 1, which is 9 choices: with one pick at mark 1 the other may be anything up to 4. So 16 - 9 = 7 ways work.

**Why this example?** It shows that the first recliner is the usual place where the count falls short.

### Brute force

Add visitors gap by gap and remember their number. That is cubic, billions of steps for 3000.

### Optimal

Let `F(i)` count good choices of `i` visitors for the first `i` recliners. From all `p[i]^i` choices remove those whose first failing recliner is `j+1`: choose which `j` are in front, `F(j)` ways for them, and `(p[i] - p[j+1])^{i-j}` for the rest. Written as repeated integration, the same count is `n!·b_n` with a simple O(n^2) recurrence.

## Writing The Solution

Read the input, call `countChoices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:every-visitor-finds-a-recliner-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: applying the formula for evenly spaced recliners to any layout.

**Count the failures by the first place they happen.**
