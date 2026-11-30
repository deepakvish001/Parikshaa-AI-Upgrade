## Problem

**Pay `a` rupees (0 ≤ a ≤ 10^9) with the fewest coins and notes from 1, 2, 5, 10, 20, 50, 100, 200, 500 and 2000. Print that fewest number. For this set, taking as many of the biggest value as fit, then the next, and so on, always gives the fewest.**

```text
Input:  3888
Output: 12
```

This problem mixes 2 ideas from the module. One is a counting loop that runs a fixed number of steps, with a `switch` inside that picks a value for each step. The other is the `/` and `%` pair from the digit loops: how many fit, and what is left.

## Understand The Problem

**Input.** One amount `a`, already read for you.

- What is a "piece"? One coin or one note. A 2000 note is 1 piece, and so is a 1 rupee coin.
- Why does the "biggest first" rule work here? For this set of values it always gives the fewest pieces. We checked it for every amount up to 20000, and above that the extra is just more 2000 notes. The statement promises it too, so you do not have to prove it.
- Is the rule right for every set? No. With coins of 1, 3 and 4, the amount 6 is best as 3 + 3 (2 pieces), but biggest first gives 4 + 1 + 1 (3 pieces). So never use this rule for a new set without a reason.
- What about `a = 0`? Nothing is handed over. Print `0`.
- How big is the answer? At most 500010, for `a = 999999999`. An `int` is enough.

**Output.** One number.

> **Note:** The number of values is fixed at 10. So the main loop always runs 10 steps, whatever `a` is. Only the numbers inside the steps grow with `a`.

## Coming Up With The Solution

Take one value `d` at a time, from the largest.

1. `a / d` is how many pieces of `d` fit into what is still to pay. Add that to `count`.
2. `a % d` is what is left after those pieces. Set `a` to that.
3. Move on to the next smaller value.

After the last value, 1, the amount left is 0.

How do you go over 10 values without a list? You do not have arrays yet. So loop `k` from 1 to 10, and inside it use a `switch` (Python: an `if`/`elif` ladder) to set `d` for step `k`: 2000 for step 1, 500 for step 2, and so on.

**Example 1:** `a = 3888` → `12`

Why this example? It is the first sample, and it uses every one of the 10 values. 2000 fits once (left 1888). 500 fits 3 times (left 388). Then 200, 100, 50, 20, 10, 5, 2 and 1 each fit once. So it is 1 + 3 + 8 = 12. Leave out any value and the answer changes.

| d | a / d | a left | count |
|---|---|---|---|
| 2000 | 1 | 1888 | 1 |
| 500 | 3 | 388 | 4 |
| 200 | 1 | 188 | 5 |
| 100 | 1 | 88 | 6 |
| 50 | 1 | 38 | 7 |
| 20 | 1 | 18 | 8 |
| 10 | 1 | 8 | 9 |
| 5 | 1 | 3 | 10 |
| 2 | 1 | 1 | 11 |
| 1 | 1 | 0 | 12 |

**Example 2:** `a = 1000000000` → `500000`

Why this example? It is the second sample. 2000 divides it exactly, so the first step does all the work and the other 9 steps add 0. A step that adds 0 is fine; it is not skipped.

**Example 3:** `a = 40` → `2`

Why this example? It needs 2 notes of 20. A program that forgot 20 in its list would give 4 notes of 10 instead.

**Example 4:** `a = 0` → `0`

Why this example? Every `a / d` is 0, so the count stays 0. Nothing special is needed, but you must still print the 0.

**Observations.**

- `a % d` is always smaller than `d`. So after the 2000 step less than 2000 is left, after the 500 step less than 500, and so on.
- Most values end up used 0, 1 or 2 times. Only 2000 can be used many times, because nothing bigger comes before it.
- This is the change rule a shop uses, done with `/` and `%` instead of counting notes one by one.

### Brute force

Act like a cashier who hands over 1 piece at a time. While the current value still fits, give 1 piece and take it off. When it no longer fits, move to the next smaller value.

```text
READ a
count ← 0
d ← 2000
WHILE d > 0:
    WHILE a ≥ d:
        a ← a − d
        count ← count + 1
    d ← the next smaller value (0 after 1)
PRINT count
```

It is correct. But its inner loop runs once per piece, so for `a = 10^9` it runs 500000 times instead of 1. Here that is still fast, because 10^9 / 2000 is small. With a biggest value of 1, or with 10^18 rupees, it would be far too slow.

### Optimal

```text
READ a
count ← 0
FOR k FROM 1 TO 10:
    d ← the k-th value of 2000, 500, 200, 100, 50, 20, 10, 5, 2, 1
    count ← count + a / d
    a ← a % d
PRINT count
```

**A wrong turn: one value left out.** When you type 10 cases, it is easy to skip one, say 20. The code still compiles and many amounts still come out right. But 40 then prints 4 (four 10s) instead of 2, and the first sample prints 13.

**Another wrong turn: smallest first.** If the cases go 1, 2, 5, ... the 1 rupee coin comes first and pays everything. The program always prints `a`. The order of the values is part of the rule.

**A third wrong turn: no `a = a % d`.** If you only add `a / d`, the amount never goes down. Every value counts the whole amount again, and `3888` prints `7333`.

> **Note:** Each step needs a pair of lines: `count += a / d;` and then `a = a % d;`. If you write the first line, write the second one at once. One without the other is always a bug.

## Writing The Solution

Check these before you submit:

- Does the loop run exactly 10 steps, one per value?
- Are the 10 values all there, from 2000 down to 1, in that order?
- Do you add `a / d` and then set `a = a % d` in every step?
- Is the print after the loop, once?
- Does `a = 0` print `0`?
- Do the samples print `12` and `500000`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `a = 3888`.

[[visual:coins-dry-run]]

| k | d | count | a left |
|---|---|---|---|
| 1 | 2000 | 1 | 1888 |
| 2 | 500 | 4 | 388 |
| 3 | 200 | 5 | 188 |
| 10 | 1 | 12 | 0 |

The rows for `k` from 4 to 9 are in the table of Example 1. At the end `a` is 0, which proves every rupee was paid.

**What is the time complexity?** The loop always runs 10 steps, so it is O(1): the same work for `a = 1` and for `a = 10^9`. The brute force is O(a / 2000 + answer), because it loops once per piece.

**What is the space complexity?** O(1): `a`, `d`, `k` and `count`.

**Interesting observations.**

- The biggest answer is not for `a = 10^9` but for `a = 999999999`: 499999 notes of 2000 and then 11 more pieces for 1999, which makes 500010.
- If the 1000 note were added back to the set, the rule would still work. Adding a strange value, like 3, can break it, as the 1, 3, 4 example shows.

**Common mistakes.**

- Leaving one value out of the `switch`.
- Going from the smallest value up.
- Forgetting `a = a % d`.
- Writing a loop that subtracts 1 note at a time, which is slow for big amounts with small top values.

> **Note:** A good test for this kind of problem is an amount that needs every value once, like 3888. If any value is missing or out of order, that one test shows it.

**Related problems.** `notes-change-breakdown` does the same `/` and `%` steps for 3 notes without a loop. `count-multiples-range` uses `/` to count how many times a number fits. `digits-last-to-first` repeats `% 10` and `/ 10` in a loop, the same pair of tools.

**Interview follow-up.** What if the set were 1, 3 and 4, where the rule fails? Then you need to try more than one choice, for example with a table of the best answer for every amount from 0 up to `a`. That is dynamic programming, and it needs arrays, which come later.

**Go from the largest value down, and in each step add `a / d` to the count and keep `a % d`.**
