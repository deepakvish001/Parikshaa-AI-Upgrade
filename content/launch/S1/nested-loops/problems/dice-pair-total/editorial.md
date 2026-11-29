## Problem

**Nyima's game has 2 dice: the first shows 1 to `a`, the second 1 to `b` (both at most 1000). Count the ordered pairs `(x, y)` with `x + y = s`. Use 2 loops: every `x` outside, every `y` inside.**

```text
Input:  3 4 5
Output: 3
```

The last problem printed a full grid of `i × j`. This one walks the same kind of full grid, `a` rows and `b` columns, but prints nothing inside it. It only counts the cells that match.

## Understand The Problem

**Input.** 3 whole numbers `a`, `b` and `s`, already read for you.

- What is a pair? One face `x` from the first die and one face `y` from the second die.
- Does order matter? **Yes.** The dice are different, so `(1, 4)` and `(4, 1)` are 2 results, as long as both fit. With 2 six-sided dice and `s = 7`, all 6 results `(1, 6)`, `(2, 5)`, ..., `(6, 1)` count.
- Can `x` and `y` be equal? **Yes.** `(6, 6)` is a fine result for 12.
- Can the answer be 0? **Yes**, for example when `s = 1`, or when `s` is bigger than `a + b`.

**Output.** One number: the count.

> **Note:** "Pairs of 2 different things" and "pairs from 2 different dice" are not the same question. In the first, `(2, 5)` and `(5, 2)` are one pair. Here they are 2 results. That is why the inner loop starts at 1, not at `x`.

## Coming Up With The Solution

Think of a table with `a` rows (the first die) and `b` columns (the second die). Each cell `(x, y)` is one possible result. We visit every cell and add 1 to a counter when `x + y = s`.

**Example 1:** `3 4 5` → `3`

Why this example? It is the first sample. The results are `(1, 4)`, `(2, 3)` and `(3, 2)`. The dice have different sizes, so you can check that `y` never goes past 4.

**Example 2:** `6 6 12` → `1`

Why this example? It is the second sample. The only result is `(6, 6)`, which uses the last face of both dice. A loop written with `< a` or `< b` misses it and prints 0.

**Example 3:** `6 6 7` → `6`

Why this example? Every `x` from 1 to 6 has a partner `y = 7 − x`. If the inner loop starts at `y = x`, it finds only `(1, 6)`, `(2, 5)` and `(3, 4)`, which is 3.

**Example 4:** `5 3 20` → `0`

Why this example? The biggest total is 5 + 3 = 8, so 20 can never be made. The counter stays 0, and we must still print it.

| a b s | Results | Count |
|---|---|---|
| 3 4 5 | (1, 4), (2, 3), (3, 2) | 3 |
| 6 6 12 | (6, 6) | 1 |
| 6 6 7 | (1, 6) to (6, 1) | 6 |
| 5 3 20 | none | 0 |

**Observations.**

- For each `x`, at most one `y` can work: `y = s − x`. So the count is never more than `a`.
- The counter is set once before both loops. If it were set inside the outer loop, each new `x` would wipe out the earlier finds.
- The work is `a × b` checks, at most 10^6. That is small.

### Brute force

Visit every cell of the table: that is the nested loop, and it is the code we submit here.

```text
READ a, b, s
count ← 0
FOR x FROM 1 TO a:
    FOR y FROM 1 TO b:
        IF x + y = s THEN count ← count + 1
PRINT count
```

The inner line runs `a × b` times. With 1000 faces on each die that is 10^6 checks, which takes a moment even in Python. For this chapter, this is the right tool: it is short, and you can trust it.

### Optimal

The inner loop is doing more work than it needs. Once `x` is fixed, `y` has to be `s − x`. So we can drop the inner loop and just check whether that one `y` is a real face.

```text
READ a, b, s
count ← 0
FOR x FROM 1 TO a:
    y ← s - x
    IF y ≥ 1 AND y ≤ b THEN count ← count + 1
PRINT count
```

That is `a` steps instead of `a × b`. You will meet this idea again in `two-coin-ways`, where 2 full loops would be far too slow.

**A wrong turn: starting `y` at `x`.** In the lesson, pairs `i < j` came from `j = i + 1`, and pairs `i ≤ j` from `j = i`. Copying that habit here throws away half the answer, because `(5, 2)` is never tried. Ask first: are the 2 items from the same list, or from 2 different lists?

**Another wrong turn: copying the outer header.** Writing `for (int y = 1; y <= a; y++)` because the line above said `a` is an easy slip. It is right only when the 2 dice have the same size.

> **Note:** Read each loop header aloud: "x from 1 to a", "y from 1 to b". Each part (start, check and step) must name its own variable and its own limit.

## Writing The Solution

Check these before you submit:

- Is `count` set to 0 once, before the outer loop?
- Does `x` go from 1 to `a` and `y` from 1 to `b`, both with `<=`?
- Does the inner loop start at 1, not at `x`?
- Is the count printed once, after both loops, even when it is 0?
- Do `3 4 5` and `6 6 12` print 3 and 1?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `3 4 5`.

[[visual:dice-dry-run]]

| x | y tried | Match | count after the row |
|---|---|---|---|
| 1 | 1, 2, 3, 4 | y = 4 | 1 |
| 2 | 1, 2, 3, 4 | y = 3 | 2 |
| 3 | 1, 2, 3, 4 | y = 2 | 3 |

Each row tries all 4 faces of the second die, because the inner loop runs completely for every `x`. In all, 12 checks are made and 3 match.

**What is the time complexity?** The check runs `a × b` times: O(a × b), at most 10^6. The one-loop version is O(a).

**What is the space complexity?** O(1): just `a`, `b`, `s`, `x`, `y` and the counter.

**Interesting observations.**

- The answer is the same if you swap the 2 dice: `a b s` and `b a s` give the same count.
- The biggest count for 2 dice of 1000 faces is 1000, for `s = 1001`.

**Common mistakes.**

- The inner loop from `x`, which counts only `x ≤ y`.
- `< a` or `< b`, which drops the last face.
- `y <= a` in the inner loop, copied from the outer one.
- The counter reset inside the outer loop.

> **Note:** A test with 2 dice of different sizes catches more mistakes than a test with equal dice. Always try one, like `4 9 10`.

**Related problems.** `product-grid-print` walks the same full grid and prints every cell. `two-coin-ways` uses the "only one partner works" idea to turn 2 loops into 1.

**Interview follow-up.** How would you count the pairs with `x + y ≤ s` instead? Use the same 2 loops and change `==` to `<=`. With the one-loop idea, for each `x` add how many `y` from 1 to `min(b, s − x)` there are, when that is at least 1.

**Visit every pair with 2 loops that both start at 1, count the matches in a counter set once before them, and remember that for a fixed `x` only `y = s − x` can work.**
