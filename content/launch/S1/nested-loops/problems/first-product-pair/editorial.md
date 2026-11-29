## Problem

**Devika has `t` tiles (1 ≤ t ≤ 10^8) and wants a full rectangle `a × b = t` with `a ≤ b ≤ n` (1 ≤ n ≤ 3000). She tries `a = 1, 2, ...` and, for each `a`, `b = a, a + 1, ...`. Print the first pair that works in this order, or `NONE`. The search must stop both loops at the first hit.**

```text
Input:  6 12
Output: 2 6
```

The lesson warned that `break` leaves only the loop it sits in. This problem is built around that warning. The pair is found deep inside the inner loop, but the outer loop must stop too, and only a flag can carry that message out.

## Understand The Problem

**Input.** 2 whole numbers `n` and `t`, already read for you.

- What does "first" mean? First in the order Devika tries: the smallest `a` that has a working `b`. For `6 12` both `2 6` and `3 4` are rectangles, but `a = 2` comes before `a = 3`.
- Why does `b` start at `a`? So that `a ≤ b`. Without it, `4 3` would also be tried, which is the same rectangle turned around.
- When is the answer `NONE`? When no `a ≤ b ≤ n` multiplies to `t`. Examples: `t` is more than `n × n`, or `t` is a prime bigger than `n`, like `3 7`.
- Can `a × b` overflow? No. `a` and `b` are at most 3000, so `a × b` is at most 9 × 10^6.

**Output.** 1 line: `a b`, or `NONE` in capital letters.

> **Note:** "The first pair in loop order" means the loop order is part of the problem. Swapping the 2 loops gives a different "first" pair.

## Coming Up With The Solution

Write the 2 loops exactly as Devika tries the sizes. Inside the inner loop, test `a × b == t`. The hard part is stopping.

**Example 1:** `6 12` → `2 6`

Why this example? It is the first sample, and it has 2 working pairs. For `a = 1`, `b` would need to be 12, too big. For `a = 2`, `b = 6` works. The search must stop here, or it will go on to `3 4`.

**Example 2:** `3 7` → `NONE`

Why this example? It is the second sample. Both loops run to the end without a hit, so the flag stays false and we print `NONE`.

**Example 3:** `12 12` → `1 12`

Why this example? It has 3 pairs: `1 12`, `2 6` and `3 4`. A program that breaks only the inner loop keeps going and ends with the last pair, `3 4`. A program with swapped loops finds the smallest `b` first, which is also `3 4`.

**Example 4:** `3000 9000000` → `3000 3000`

Why this example? The only pair is the very last one tried, so the search runs through all 4.5 × 10^6 pairs. It checks the speed.

| Input | Pairs that work, in loop order | First pair |
|---|---|---|
| 6 12 | 2 6, 3 4 | 2 6 |
| 3 7 | none | NONE |
| 12 12 | 1 12, 2 6, 3 4 | 1 12 |
| 7 49 | 7 7 | 7 7 |

**Observations.**

- Every `break` belongs to the nearest loop around it. A `break` in the `b` loop says nothing to the `a` loop.
- A flag is how the inner loop tells the outer loop "I found it". It is set inside and checked outside.
- The saved pair must not change after the flag is set. That is exactly what stopping both loops guarantees.

### Brute force

Try every pair in loop order, and stop both loops at the first hit. This is the method the problem asks for. At most about 4.5 × 10^6 pairs are tried, which is fast enough.

```text
READ n, t
found ← false
FOR a FROM 1 TO n:
    FOR b FROM a TO n:
        IF a × b = t THEN
            save a, b;  found ← true
            BREAK                          (leaves the b loop)
    IF found THEN BREAK                    (leaves the a loop)
IF found THEN PRINT a, b  ELSE PRINT "NONE"
```

### Optimal

For a fixed `a`, only 1 value of `b` can possibly work: `b = t / a`, and only when `a` divides `t`. So the inner loop is not needed at all.

```text
FOR a FROM 1 TO n:
    IF t MOD a = 0 AND a ≤ t / a ≤ n THEN
        PRINT a, t / a;  STOP
PRINT "NONE"
```

This is O(n). For `6 12`: `a = 1` gives `b = 12`, too big; `a = 2` gives `b = 6`, which works. It is a good check of the 2-loop answer.

**A wrong turn: one break only.** Many people write the inner `break` and think the search is over. It is not. The outer loop moves on to `a = 3`, finds `3 4`, and overwrites the saved pair. For `6 12` the program prints `3 4`. Worse, if you print inside the inner loop instead of saving, every pair gets printed, one per line.

**Another wrong turn: swapping the loops.** With `b` outside and `a` inside, the first hit is the pair with the smallest `b`. For `6 12` that is `3 4`. Both loops cover the same pairs, but in a different order, so "first" means something else.

> **Note:** After the inner loop closes, write `if found: break` at once, before anything else in the outer loop. Then nothing can run after the hit.

## Writing The Solution

Check these before you submit:

- Is `found = false` set once, before both loops?
- Does the outer loop run `a` from 1 to `n`, and the inner loop `b` from `a` to `n`?
- On a hit, do you save `a` and `b`, set `found`, and `break`?
- Is `if found: break` right after the inner loop, inside the outer loop?
- Do you print `NONE` in capital letters when `found` is still false?
- Do `6 12`, `3 7` and `12 12` print `2 6`, `NONE` and `1 12`?

In Python, the loop variables keep their last values after a `break`, but saving the pair in `ra` and `rb` makes the code clearer and works the same in every language.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `6 12`.

[[visual:first-product-dry-run]]

| a | b tried | a × b | Hit? |
|---|---|---|---|
| 1 | 1 to 6 | 1 to 6 | no |
| 2 | 2, 3, 4, 5, 6 | 4, 6, 8, 10, 12 | yes at b = 6 |
| 3 | not tried | none | outer break |

The program prints `2 6`.

**What is the time complexity?** In the worst case, the answer is `NONE` or the last pair, and every pair `a ≤ b ≤ n` is tried. That is about `n × n / 2` pairs, so O(n²). For `n = 3000` it is about 4.5 × 10^6 steps. The 1-loop way is O(n).

**What is the space complexity?** O(1): `n`, `t`, `a`, `b`, the saved pair and the flag.

**Interesting observations.**

- If `a = 1` works, it always wins: that happens exactly when `t ≤ n`.
- The first pair is the "longest and thinnest" rectangle that fits. The swapped loops find the "squarest" one instead.

**Common mistakes.**

- Only the inner `break`, so a later pair overwrites the first.
- Printing inside the inner loop, so many lines come out.
- Swapping the loop order.
- Forgetting the `NONE` case, which prints nothing or prints `0 0`.

> **Note:** To test a "stop at the first" program, always use an input with many answers, like `12 12`. With only 1 answer, a missing `break` cannot be seen.

**Related problems.** `goldbach-smallest-pair` also stops an outer loop after inner tests. `primes-count-trial` is the opposite case, where the inner `break` must leave only the inner loop. `triplets-fixed-sum` counts every pair instead of stopping at the first.

**Interview follow-up.** How would you print the squarest rectangle instead? Go through `a` from 1 while `a × a ≤ t`, and keep the last `a` that divides `t` with `t / a ≤ n`. That one has the smallest gap between `a` and `b`. For `12 12` it gives `3 4`.

**Set a flag on the hit, `break` the inner loop, and check the flag right after it to `break` the outer loop too.**
