## Problem

**Kshitij gives out tokens n, n + 1, n + 2, ... (1 ≤ n ≤ 10^9). A token is lucky when its digit sum is a multiple of 10. Print the first lucky token `m` with `m ≥ n`, using a loop that stops with `break` as soon as it finds one.**

```text
Input:  76
Output: 82
```

This problem joins 2 things you already know. The digit loop from the digit chapter adds the digits of one number. The `break` from this chapter stops a search at the first hit. Put the digit loop inside a search loop, and you have the whole program.

## Understand The Problem

**Input.** One whole number `n`, the next token. The starter has already read it into an `int`.

- Can `n` itself be lucky? **Yes.** 19 has digit sum 10, so the answer for 19 is 19. The statement says `m ≥ n`, not `m > n`.
- Can the walk be long? It is at most 18 steps, as we will see. So the loop does at most 19 tries.
- Can the answer pass 10^9? **Yes**, a little. For `n = 10^9` the answer is 1000000009. That is still far below the `int` limit of 2147483647.
- Is a digit sum of 20 lucky? **Yes.** 20 is a multiple of 10. So is 30, 40 and so on, up to 80.

**Output.** One number: the first lucky token.

> **Note:** "Multiple of 10" means `s % 10 == 0`. It does not mean `s == 10`. The token 299 has digit sum 20, and it is lucky.

## Coming Up With The Solution

We do not know in advance how many tokens we must try. That is exactly the job of a loop that runs "until found": start at `m = n`, check `m`, and if it is not lucky, move to `m + 1`. When a check succeeds, `break`.

**Example 1:** `76` → `82`

Why this example? It is the first sample, and the walk crosses a carry. The digit sums go 13, 14, 15, 16 for 76 to 79. Then 80 has digit sum 8, because the 9 became 0 and the 7 became 8. After that, 81 gives 9 and 82 gives 10. We break at 82. The digit sum does not always go up by 1, so we cannot jump straight to the answer by a formula; we try each token.

**Example 2:** `19` → `19`

Why this example? It is the second sample. The very first try is already lucky. A loop that starts at `n + 1` would miss it and print 28.

**Example 3:** `1` → `19`

Why this example? It is the longest walk. The tokens 1 to 9 have digit sums 1 to 9, the token 10 has digit sum 1 again, and the sums climb to 10 only at 19. That is 18 steps, the most this problem ever needs.

**Example 4:** `299` → `299`

Why this example? The digit sum is 20, not 10. A program that checks `s == 10` walks on to 307 and prints the wrong token.

| n | Tries | Digit sums seen | Answer |
|---|---|---|---|
| 76 | 7 | 13, 14, 15, 16, 8, 9, 10 | 82 |
| 19 | 1 | 10 | 19 |
| 1 | 19 | 1 to 9, 1 to 10 | 19 |
| 299 | 1 | 20 | 299 |

**Why at most 18 steps?** From `n`, after at most 9 steps we reach a token that ends in 0. Call it `b`. The 10 tokens `b`, `b + 1`, ..., `b + 9` only change the last digit, so their digit sums are 10 numbers in a row. One of any 10 numbers in a row is a multiple of 10. So the answer is at most `b + 9`, which is at most `n + 18`.

**Observations.**

- The search always ends, because of the bound above. A `while (true)` loop is safe here.
- We need `m` after the loop, to print it. So the digit loop must work on a copy of `m`.
- Each try costs at most 10 steps of the digit loop, because tokens have at most 10 digits.

### Brute force

Look at all 19 tokens from `n` to `n + 18` with a fixed `for` loop. Add the digits of each one, and keep the first lucky one.

```text
READ n
answer ← -1
FOR m FROM n TO n + 18:
    s ← digit sum of m
    IF s MOD 10 = 0 AND answer = -1 THEN answer ← m
PRINT answer
```

It is right, and it is fast. But it has 2 weak points. It needs the bound 18 before it starts, and we only know that bound because we did the proof above. And it keeps looping after the answer is found, which is wasted work. Our brute check in Python does exactly this, and adds the digits as text.

### Optimal

```text
READ n
m ← n
LOOP FOREVER:
    t ← m
    s ← 0
    WHILE t > 0:
        s ← s + (t MOD 10)
        t ← t / 10
    IF s MOD 10 = 0 THEN BREAK
    m ← m + 1
PRINT m
```

The outer loop has no condition of its own. The only way out is the `break`, and it happens at the first lucky token. Because `break` leaves only the loop it is written in, it must sit in the outer loop, after the digit loop has finished, not inside the digit loop.

**A wrong turn: taking digits out of `m`.** It is tempting to write `while (m > 0) { s += m % 10; m /= 10; }`. It adds the digits correctly, but it leaves `m` at 0. For 19 the program then breaks and prints 0. For 76 it is worse: `m` becomes 0, then 1, then 0 again, and the loop never finds a lucky token. Always copy first: `t = m`.

**Another wrong turn: starting at `n + 1`.** "The next token" sounds like "the one after `n`". But the statement says the token `n` counts. For 64 the answer is 64, not 73.

> **Note:** You could also write this with a `do-while`: do { work out `s` for `m`; if not lucky, `m++` } while (not lucky). The `while (true)` with `break` is easier to read, because the test is written only once.

## Writing The Solution

Check these before you submit:

- Does `m` start at `n`, not at `n + 1`?
- Does the digit loop use a copy `t`, so `m` is safe?
- Is `s` set back to 0 for every new token?
- Is the test `s % 10 == 0`, not `s == 10`?
- Is the `break` in the outer loop, after the digit loop?
- Does `76` print 82, `19` print 19 and `1` print 19?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `76`.

[[visual:lucky-token-dry-run]]

| m | s | s % 10 | What happens |
|---|---|---|---|
| 76 | 13 | 3 | m becomes 77 |
| 77 | 14 | 4 | m becomes 78 |
| 78 | 15 | 5 | m becomes 79 |
| 79 | 16 | 6 | m becomes 80 |
| 80 | 8 | 8 | m becomes 81 |
| 81 | 9 | 9 | m becomes 82 |
| 82 | 10 | 0 | break |

After the break the program prints 82.

**What is the time complexity?** At most 19 tries, and each try runs the digit loop at most 10 times. So it is O(19 × 10), which is a constant: the program is instant even for `n = 10^9`.

**What is the space complexity?** O(1): just `n`, `m`, `t` and `s`.

**Interesting observations.**

- If `s` is not set back to 0 for each token, the sums pile up, and the program breaks at the wrong token.
- Big tokens often have digit sums of 30 or 40. That is why `s == 10` fails on most large tests, not only on rare ones.

**Common mistakes.**

- Starting at `n + 1`, so a lucky `n` is skipped.
- Taking the digits out of `m` itself, so `m` is 0 when you print it.
- Checking `s == 10` instead of `s % 10 == 0`.
- Forgetting `s = 0` inside the outer loop.
- Putting `break` inside the digit loop, which only ends the digit loop.

> **Note:** When a loop has a "copy and destroy" part inside it, ask: which variable do I still need after this? Destroy only the copy.

**Related problems.** `add-until-limit` is another loop that stops with `break` when a condition first becomes true. `first-equal-neighbours` also stops at the first hit, but the hit is found by comparing each value with the one before it.

**Interview follow-up.** What if the rule were "digit sum is a multiple of `k`" for some `k` up to 50? The proof above no longer gives a small bound, so you would rely on the `break` and not on a fixed count. Try to find how long the longest walk can get for `k = 20`.

**Start at `m = n`, add the digits of a copy of `m`, and `break` at the first `m` whose digit sum is a multiple of 10; it is never more than 18 steps away.**
