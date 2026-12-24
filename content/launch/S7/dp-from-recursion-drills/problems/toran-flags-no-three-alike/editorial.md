## Problem

**Count the rows of n flags in m colours that never have three equal neighbours.**

```text
Input   Output
5 2     16
```

With 2 colours, 16 of the 32 rows of 5 flags are allowed.

## Understand The Problem

- `n` is the length of the row and `m` the number of colours.
- Two equal neighbours are allowed, three are not.
- The count is printed modulo 1000000007.

> **Note:** State: how many equal flags end the row, one or two. Transition: a different colour, or the same colour once more. Base case: one flag, m rows.

## Coming Up With The Solution

### Example 1: three colours and three flags

Take m = 3. One flag gives single = 3 and double = 0. Two flags give single = 3 × 2 = 6 and double = 3. Three flags give single = 9 × 2 = 18 and double = 6, in total 24.

**Why this example?** It is small enough to check: 27 rows minus the 3 rows of one colour.

### Brute force

Recurse over the positions and try every colour, skipping a third equal one. That visits about m to the power n rows, which is impossible already for 30 flags.

### Optimal

The future of a row depends only on how many equal flags end it. So keep two counts. A different colour has m − 1 choices and starts a new run of one, from either count. The same colour is possible only after a run of one, and it makes a run of two. Each new flag reads only the previous two counts, so two variables are enough.

## Writing The Solution

Read the input, call `toranWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:toran-flags-no-three-alike-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: adding double into the new double. That allows a third flag of the same colour.

**When a rule limits runs, put the run length in the state.**
