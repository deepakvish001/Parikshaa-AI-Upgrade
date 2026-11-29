## Problem

**Three whole numbers `a`, `b` and `c` (each from -10^9 to 10^9). Print the largest, using only `if`: keep a best value so far, and do not use `max`.**

```text
Input:  -500 1200 300
Output: 1200
```

You already know the shape for 2 numbers from the lesson: start with `bigger = a`, then change it if `b` is bigger. Here we stretch that shape to 3 numbers. It looks like a small step, but 2 classic mistakes live right here. Both of them pass a careless test and fail a careful one.

## Understand The Problem

**Input.** One line with 3 whole numbers. The starter has already read them into `int` variables.

- Can the numbers be negative? **Yes.** A stall can make a loss, and all 3 can be losses.
- Can numbers be equal? **Yes.** Then the largest value is printed once.
- Is `int` enough? **Yes.** Each number is at most 10^9 in size, and we only compare. Nothing is added or multiplied.

**Output.** One whole number: the largest of the 3.

**Process.** Look at the numbers one by one, and remember the best one seen so far.

> **Note:** The answer is always one of the 3 numbers. So the starting value of `best` must also be one of them. A made-up start like 0 can win by mistake when every real number is below it.

## Coming Up With The Solution

Think of Mr. Mishra reading the 3 results off a slip, one at a time, with a pencil mark next to the best one so far.

**Example 1:** `-500 1200 300` → `1200`

Why this example? It is the first sample, and the largest is in the middle. Best starts at -500, moves to 1200, and stays there because 300 is smaller. Code that compares `c` only with `a` says 300 here, since 300 > -500.

**Example 2:** `700 250 900` → `900`

Why this example? It is the second sample, and the largest is last. Best starts at 700, stays at 700 after 250, and moves to 900.

**Example 3:** `-8 -3 -6` → `-3`

Why this example? All 3 are losses. The answer is negative. Code that starts with `best = 0` never moves, because no result is above 0, and it prints 0, which is not even a stall's result.

**Example 4:** `5 5 2` → `5`

Why this example? A tie for the top. With `b > best`, the second 5 does not replace the first, and that is fine: the value is the same. Equal values never change the answer.

**Observations.**

- After each step, `best` is the largest of the numbers seen so far. That is the promise the code keeps.
- Each `if` has no `else`: when the new number is not bigger, nothing needs to happen. This is the "default, then change it only sometimes" shape.
- The 2 `if` blocks are separate, one after the other, and that is correct here. The second one must look at `best`, which the first one may have changed.

### Brute force

Sort the 3 numbers and take the last one:

```text
values ← sort(a, b, c)     (small to large)
PRINT the last of values
```

It is easy to trust, so it makes a good checker. But it uses sorting, which we have not built yet, and it does more work than needed: it puts all 3 numbers in order when we only want the top one.

### Optimal

```text
READ a, b, c
best ← a
IF b > best:
    best ← b
IF c > best:
    best ← c
PRINT best
```

**A wrong turn: comparing with `a` only.** `if (b > a) best = b;` then `if (c > a) best = c;`. It reads well: "is b better than a, is c better than a". But it never asks whether `c` beats `b`. On the first sample, 300 > -500 is true, so `best` becomes 300 and the 1200 is lost. The fix is one word: compare with `best`, not with `a`.

**Another wrong turn: starting at 0.** `best = 0`, then 3 checks. Both samples pass, because each has a positive result. Then a bad day comes, `-8 -3 -6`, and the code prints 0.

**A third wrong turn: a nested `if` with a missing case.** `if (a > b) { if (a > c) print a; else print c; } else { print b; }`. Both samples pass again. But in the `else`, `b` is printed without being compared with `c`. For `1 5 9` it prints 5. A nested version can be made right, but it needs an `if` in both blocks, and the running best is simpler.

> **Note:** "It passed both samples" proves very little here. 2 of the 3 wrong turns pass both samples. Always add your own tests: the largest first, middle and last, all negative, and a tie.

## Writing The Solution

Check these before you submit:

- Does `best` start at `a`, not at 0?
- Does each `if` compare the new number with `best`?
- Is it `>` (or `>=`, either is fine here), with braces on each block?
- Is there no `max` call, as the problem asks?
- Is `best` printed once, after both `if` blocks?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `-500 1200 300`.

[[visual:largest-dry-run]]

| Step | a | b | c | best |
|---|---|---|---|---|
| read | -500 | 1200 | 300 | – |
| start | -500 | 1200 | 300 | -500 |
| take-b | -500 | 1200 | 300 | 1200 |
| check-c | -500 | 1200 | 300 | 1200 |

Then `1200` is printed. At the `check-c` step, `300 > 1200` is false, so the block is skipped and `best` keeps its value.

**What is the time complexity?** O(1): exactly 2 comparisons for 3 numbers. The brute force also runs in O(1) for 3 numbers, but sorting does more comparisons.

**What is the space complexity?** O(1): 4 small `int` boxes.

**Interesting observations.**

- For `n` numbers, the same idea needs `n − 1` comparisons, one per new number. With a loop, which comes later in S1, this becomes the standard way to find the largest value in a list.
- Here `>` and `>=` give the same printed answer, because a tie keeps the same value. If we had to print **which** stall won, the choice would matter: `>` keeps the first stall on a tie, and `>=` moves to the later one.
- The smallest value works the same way with `<`.

**Common mistakes.**

- Comparing each number with `a` instead of with `best`.
- Starting at 0, which fails when all numbers are negative.
- Nested blocks that forget to compare `b` with `c`.
- Using an `else` that sets `best = c`, which throws away a larger `b`.

> **Note:** A running best needs a real starting value. Use the first number, never a guess like 0 or -1.

**Related problems.** `point-quadrant` uses an `if` inside both blocks of another `if`, which is the nested shape done right. `bigger-of-two-if` is the 2-number version of this exact idea.

**Interview follow-up.** How would you print the second largest of the 3 numbers, still with only `if`? Keep 2 boxes, `first` and `second`. When a new number beats `first`, the old `first` moves down to `second`. When it beats only `second`, it replaces `second`. Try it on `-500 1200 300`: the answer is 300.

**To find the largest with only `if`, start `best` at the first number and compare every new number with `best`, never with the first one.**
