## Problem

**A jar has `s` toffees (0 ≤ s ≤ 10^6) and a class has `k` children (1 ≤ k ≤ 1000). Every child gets the same number of toffees, as many as possible. Print each child's share and the toffees left in the jar.**

```text
Input:  17 5
Output: 3 2
```

Fair sharing is the oldest use of division. The new part is that the leftover matters as much as the share.

## Understand The Problem

Read the bounds slowly. Each one tells you something about the code.

**Input.** 2 whole numbers, `s` and `k`, already read for you.

- Can `s` be 0? **Yes.** An empty jar gives a share of 0 and 0 left.
- Can `k` be 0? **No.** The smallest class has 1 child. That matters, because dividing by 0 is a runtime error.
- Can `s` be smaller than `k`? **Yes.** Then nobody gets a toffee, and all of them stay in the jar.
- Do the values fit in an `int`? **Yes.** The largest is 1000000.

**Output.** 2 numbers with one space: the share, then the toffees left.

**Process.** Think of rounds. In one round, Mrs. Fernandes walks past all `k` children and gives each 1 toffee. She can do a full round only if the jar still has at least `k` toffees. The number of full rounds is the share. What is in the jar when she stops is the leftover.

> **Note:** "As many as possible" is what makes the answer unique. With 17 toffees and 5 children, giving 2 each and keeping 7 is also fair, but it is not as many as possible. The leftover must always be smaller than `k`. If it were `k` or more, she could do one more round.

## Coming Up With The Solution

Let us share a few jars on paper.

**Example 1:** `17 5` → `3 2`

Why this example? It is the first sample. 3 rounds use 15 toffees and 2 are left. Both parts are above 0, the normal case.

**Example 2:** `3 7` → `0 3`

Why this example? It is the second sample. There are fewer toffees than children. Integer division gives 3 / 7 = 0, and all 3 toffees stay.

**Example 3:** `20 4` → `5 0`

Why this example? The toffees share exactly. The remainder is 0, and we must print it.

**Example 4:** `19 5` → `3 4`

Why this example? 19 / 5 is 3.8 in normal maths. A program that rounds would give 4 each, which needs 20 toffees. The jar has only 19. This case catches rounding.

**Observations.**

- Share is the quotient `s / k`. Leftover is the remainder `s % k`.
- `share * k + left` always gives back `s`. That is how you check an answer.
- Since `k` is at least 1, `/` and `%` are always safe here.

### Brute force

Do exactly what the teacher does, round by round.

```text
share ← 0
WHILE s ≥ k:
    s ← s − k          (one round: 1 toffee to each child)
    share ← share + 1
PRINT share, s
```

When the loop stops, the jar has fewer than `k` toffees, so `s` is the leftover. It is correct and easy to believe. But it is slow when `k` is small: with 1000000 toffees and 1 child it runs 1000000 rounds. It also needs a loop, which comes later. Division counts all the rounds in one step.

### Optimal

```text
READ s, k
share ← s / k       (whole-number division)
left  ← s % k       (remainder)
PRINT share, " ", left
```

**A wrong turn.** Rounding. "19 / 5 is 3.8, which is close to 4, so each child gets 4." In Python, `round(s / k)` does this. Then the leftover is 19 − 4 × 5 = −1, a negative number of toffees. Integer division cuts the decimal part on purpose. Fair sharing must never hand out more than the jar has.

**Another wrong turn.** `left = s - share`. This takes away one child's share, not the share of the whole class. For `17 5` it prints `3 14`. The right form is `s - share * k`, which gives the same value as `s % k`.

**A third wrong turn.** Swapping `/` and `%`, so `17 5` prints `2 3`. A quick check: the leftover must be smaller than `k`. If your second number is not, look again.

> **Note:** The order of the 2 inputs matters. `s / k` is "toffees per child". `k / s` is a different question, and it crashes with a runtime error when `s` is 0.

## Writing The Solution

The work is 2 lines. Before you submit, check:

- Is the share `s / k` (C, C++, Java), `s // k` (Python) or `Math.trunc(s / k)` (JavaScript)?
- Is the leftover `s % k`?
- Is `s` on the left of both operators, and `k` on the right?
- Do I print the share first, then the leftover, with one space?
- Did I test `0 1`, `3 7`, `19 5` and `1000000 1`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `17 5`.

[[visual:toffee-share-dry-run]]

| Step | s | k | share | left | printed |
|---|---|---|---|---|---|
| read | 17 | 5 | – | – | – |
| share | 17 | 5 | 3 | – | – |
| left | 17 | 5 | 3 | 2 | – |
| print | 17 | 5 | 3 | 2 | `3 2` |

Check it backwards: 3 × 5 + 2 = 17, and 2 is smaller than 5. Both rules hold, so the answer is right.

**What is the time complexity?** O(1). One division, one remainder and one print. The brute force is O(s / k): it runs once per round.

**What is the space complexity?** O(1): 4 boxes, `s`, `k`, `share` and `left`.

**Interesting observations.**

- When `k` is 1, the share is `s` and nothing is left. One child takes the whole jar.
- When `s` is a multiple of `k`, the leftover is 0. So `s % k == 0` is the test for "shares exactly", which you will use often.
- The same 2 lines split minutes into hours, digits into tens, and days into weeks. Only the group size changes.

**Common mistakes.**

- Rounding the share instead of cutting it.
- Writing `s - share` instead of `s - share * k`.
- Swapping `/` and `%`, or swapping `s` and `k`.
- Using `/` in Python, which prints `3.4` instead of `3`.

> **Note:** A negative leftover or a leftover of `k` or more is a sure sign of a bug. Check these 2 limits on every test you try by hand.

**Related problems.** `last-digit-and-rest` is the same sharing with groups of 10. `days-to-weeks-days` shares days into weeks of 7.

**Interview follow-up.** What if Mrs. Fernandes wants every toffee given away, so some children get 1 extra? Then `s % k` children get `share + 1` and the rest get `share`. For `17 5`: 2 children get 4 and 3 children get 3, and 2 × 4 + 3 × 3 = 17. The same 2 operators answer it.

**Fair share is `s / k`, the leftover is `s % k`, and the leftover is always smaller than `k`.**
