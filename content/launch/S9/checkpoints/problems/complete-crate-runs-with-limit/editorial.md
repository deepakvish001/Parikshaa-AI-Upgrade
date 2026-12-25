## Problem

**Count the runs that hold each of the b supplies at least once and at most k times.**

```text
Input     Output
4 2 2     6
1 2 1 3
```

With k = 2 and crates 1, 2, 1, 3, six runs contain both supplies without using any of them three times. The longest run of all four crates fails.

## Understand The Problem

- Bit `j` of a crate says that it holds supply `j`.
- A supply is counted once for each crate that holds it.
- A run is fixed by its two ends.

> **Note:** The two conditions pull in opposite ways: long runs help the first and hurt the second.

## Coming Up With The Solution

### Example 1: one supply

Take one supply, k = 1 and crates 1, 0, 1. For the last crate, a left end at place 2 or 3 gives one holder. Place 1 gives two. So it adds 2 runs, and places 1 and 2 add 1 each, 4 in all.

**Why this example?** It shows that for one right end the good left ends lie next to each other.

### Brute force

Try every run and count each supply. That is 5 billion runs, each with up to 30 checks.

### Optimal

Fix the right end r. Making a run longer to the left only adds crates. So the runs with no supply above k start at left ends from some place low onwards, and low never moves back when r grows. The runs that hold every supply start at left ends up to a place high, which is the smallest, over all supplies, of the last crate that holds it. If a supply has not appeared yet, high is before the row. Add high - low + 1 when it is positive. Each step costs b, and low moves at most n times in all.

## Writing The Solution

Read the input, call `countRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:complete-crate-runs-with-limit-run]]

The time complexity is O(n · b) and the extra space is O(b).

Common mistake: shrinking one window until it is valid and then adding its length. Shorter runs inside it can miss a supply.

**An at-least rule and an at-most rule give two left bounds; count what lies between them.**
