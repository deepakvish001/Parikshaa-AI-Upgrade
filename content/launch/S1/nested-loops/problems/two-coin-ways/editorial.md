## Problem

**Navdeep has exactly `a` rupees (0 ≤ a ≤ 10^6). A kulfi costs `x` and a plate of gol gappe costs `y`. Count the pairs `(p, q)` of whole numbers, 0 or more, with `p × x + q × y = a`.**

```text
Input:  10 2 3
Output: 2
```

This chapter is about nested loops, and this problem is about knowing when **not** to nest. The plain idea, one loop for `p` and one for `q`, is correct but can need 10^12 steps. One small observation removes the inner loop completely.

## Understand The Problem

**Input.** 3 whole numbers `a`, `x` and `y`, already read for you.

- Can `p` or `q` be 0? **Yes.** Only plates, or only kulfis, are fine ways to spend the money.
- What about `a = 0`? Then `p = 0, q = 0` is the one way. The answer is 1, not 0.
- Is `(1, 0)` different from `(0, 1)` when `x = y`? **Yes.** One kulfi and one plate are different buys.
- Can the answer be 0? **Yes.** For `7 2 4`, every buy costs an even amount, and 7 is odd.
- How many `p` can there be? `p × x ≤ a`, so `p` goes from 0 to `a / x`. That is at most 10^6 + 1 values.

**Output.** One number: the count of pairs.

> **Note:** Once `p` is chosen, the plates must pay the rest, `a − p × x`, exactly. So for each `p` there is either exactly one `q` or none. That single fact is the whole solution.

## Coming Up With The Solution

**Example 1:** `10 2 3` → `2`

Why this example? It is the first sample. As `p` goes 0, 1, 2, 3, 4, 5, the rest goes 10, 8, 6, 4, 2, 0. Only 6 and 0 are multiples of 3, which gives `(2, 2)` and `(5, 0)`. The second way has `q = 0`.

**Example 2:** `12 4 6` → `2`

Why this example? It is the second sample. `p = 0` leaves 12 = 2 plates, so the way with no kulfi counts. A loop that starts at `p = 1` misses it and prints 1.

**Example 3:** `0 5 7` → `1`

Why this example? With no money, the loop runs only for `p = 0`. The rest is 0, and 0 is a multiple of every `y`, so we find the one way, "buy nothing".

**Example 4:** `1000000 1 1` → `1000001`

Why this example? Every `p` from 0 to 10^6 works. 2 full loops would try about 10^6 × 10^6 pairs here. The one-loop version takes 10^6 + 1 rounds.

| a x y | p tried | Rests that are multiples of y | Count |
|---|---|---|---|
| 10 2 3 | 0 to 5 | 6, 0 | 2 |
| 12 4 6 | 0 to 3 | 12, 0 | 2 |
| 0 5 7 | 0 | 0 | 1 |
| 7 2 4 | 0 to 3 | none | 0 |

**Observations.**

- The rest goes down by `x` each round, from `a` to something smaller than `x`.
- The count can never be more than `a / x + 1`, because there is at most one `q` per `p`.
- Swapping the 2 prices gives the same count.

### Brute force

The direct translation of "count the pairs" is 2 nested loops, like `dice-pair-total`.

```text
READ a, x, y
count ← 0
FOR p FROM 0 WHILE p × x ≤ a:
    FOR q FROM 0 WHILE q × y ≤ a:
        IF p × x + q × y = a THEN count ← count + 1
PRINT count
```

It is correct. But count the work as the lesson taught: the outer loop runs about `a / x` times and the inner loop about `a / y` times, so the check runs about `(a / x) × (a / y)` times. For `1000000 1 1` that is 10^12. A judge does about 10^8 simple steps in a second, so this needs hours: TLE.

### Optimal

For a fixed `p`, the inner loop is searching for a `q` with `q × y = a − p × x`. We do not need to search: that `q` exists exactly when the rest is a multiple of `y`.

```text
READ a, x, y
count ← 0
p ← 0
WHILE p × x ≤ a:
    rest ← a - p × x
    IF rest MOD y = 0 THEN count ← count + 1      (q = rest / y)
    p ← p + 1
PRINT count
```

That is at most 10^6 + 1 rounds, which is fast even in Python.

**A wrong turn: forgetting the remainder check.** It is tempting to write `q = (a − p × x) / y` and count it. But integer division rounds down. For `10 2 3` and `p = 1`, `8 / 3` is 2, and 2 plates cost 6, not 8. The pair is not a real way, but it gets counted, and every `p` is counted. The check `rest % y == 0` is what makes `q` exact.

**Another wrong turn: starting at `p = 1`.** "At least 1 kulfi" is not in the problem. The way with only plates is `p = 0`, and starting at 1 loses it.

> **Note:** When you see 2 nested loops, ask: for a fixed outer value, how many inner values can possibly work? If the answer is "at most one, and I can compute it", the inner loop can go.

## Writing The Solution

Check these before you submit:

- Does `p` start at 0?
- Does the loop run while `p * x <= a`, with `<=`?
- Is the test `(a - p * x) % y == 0`?
- Is `count` set to 0 once before the loop and printed once after it?
- Do `10 2 3`, `12 4 6` and `0 5 7` print 2, 2 and 1?

[[code-tabs]]

All values stay below about 2 × 10^6, so `int` is enough in every language.

## Testing / Reflection

Let us dry-run the code on the first sample, `10 2 3`.

[[visual:coins-dry-run]]

| p | p × x | rest | rest % 3 | count |
|---|---|---|---|---|
| 0 | 0 | 10 | 1 | 0 |
| 1 | 2 | 8 | 2 | 0 |
| 2 | 4 | 6 | 0 | 1 |
| 3 | 6 | 4 | 1 | 1 |
| 4 | 8 | 2 | 2 | 1 |
| 5 | 10 | 0 | 0 | 2 |

At `p = 6`, `p × x = 12` is more than 10, so the loop stops and prints 2.

**What is the time complexity?** The loop runs `a / x + 1` times: O(a / x), at most about 10^6. The nested brute force is O((a / x) × (a / y)), up to about 10^12.

**What is the space complexity?** O(1).

**Interesting observations.**

- Looping over the cheaper item is the worse choice: it has more rounds. If `x < y`, looping over `q` instead would be shorter. The answer is the same either way.
- When `y = 1`, every rest is a multiple of `y`, so the answer is just `a / x + 1`.

**Common mistakes.**

- Starting `p` at 1, which loses the "only plates" way.
- Dropping the remainder check, which counts every `p`.
- 2 full nested loops, which give the right answer far too slowly.
- `p * x < a` instead of `<=`, which loses the "only kulfis" way when it spends `a` exactly.

> **Note:** Before you submit nested loops, multiply the 2 loop sizes for the biggest input. If the product is far above 10^8, look for a way to compute the inner answer directly.

**Related problems.** `dice-pair-total` has the same "only one partner works" shape, with small enough sizes that the nested version is fine. `pythagorean-triples-up-to` also replaces a search for the third number with a direct check.

**Interview follow-up.** What if there were 3 items with prices `x`, `y` and `z`? Loop over `p` and `q` with 2 loops, and check whether the rest is a multiple of `z`. One loop less than the number of items is the usual pattern.

**For each `p` from 0 while `p × x ≤ a`, the plates must pay exactly the rest, so count `p` when `(a − p × x) % y == 0`: one loop, not 2.**
