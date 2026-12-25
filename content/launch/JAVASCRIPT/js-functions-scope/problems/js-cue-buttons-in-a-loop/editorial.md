## Problem

**How do you build many buttons in a loop so that each keeps its own facts and all share the board's total?**

```text
Input         Output
2 asha binu   1 asha 1 1
1 chand       2 binu 1 2
4             1 chand 1 1
1 1           1 asha 2 3
1 2
2 1
1 1
```

The first board gets two buttons and the second one. Pressing binu raises board 1's total to 2; chand starts board 2 at 1.

## Understand The Problem

- `num`, `name` and `own` belong to one button, `total` belongs to one board.
- Two boards mean that nothing may live outside `makeButtons`.

> **Note:** the number counts buttons, not rows.

## Coming Up With The Solution

### Example 1: a board with a gap

Take rows `u`, `-`, `v`. Before the loop, `total` is 0. The first round declares `num` 1 and `own` 0 and pushes a function. The dash is skipped. The third round declares a new `num` 2 and a new `own` 0. Press button 2, then button 1: the first press gives `2 v 1 1`, the second `1 u 1 2`.

**Why this example?** both buttons start their own count at 1 while the total goes on.

### Brute force

Store the counts in arrays and give each function its index. It works, but the arrays only repeat what the scopes of the language can hold for you; the cost is the same, one step per press.

### Optimal

Put each variable at the level where it should be shared. `total` sits in the function, before the loop, so all buttons of one call see it. `num` and `own` sit in the loop body, so every round makes new ones, and the arrow pushed in that round keeps them alive. Building costs the number of rows, each press costs constant time.

## Writing The Solution

Read the input, call `makeButtons`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: using `var` inside the loop, which gives all buttons the same variable, or reading `buttons.length` inside the function, which sees the finished array.

**A closure keeps the variable, not a copy, so choose with care where you declare it.**
