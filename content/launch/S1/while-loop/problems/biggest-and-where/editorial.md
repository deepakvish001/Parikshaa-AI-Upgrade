## Problem

**`n` whole numbers, from -10^9 to 10^9, read one by one. Print the largest value and the first day (counting from 1) on which it appears.**

```text
Input:  5
        3 -2 7 7 1
Output: 7 3
```

This is the "best so far" pattern, one of the most used loops in all of programming. You walk through the values once and keep only 2 things in your head: the best value seen up to now, and where you saw it. The 2 traps are small but common: what the best should **start** at, and what to do on a **tie**.

## Understand The Problem

**Input.** First `n`, then `n` values on the next line. The starter reads `n`. You read the values inside your loop, one per round.

- Can the values be negative? **Yes**, and they can **all** be negative. Karamjit may have a bad week.
- Can the largest value repeat? **Yes.** Then we want the **first** day it appears.
- Can `n` be 1? **Yes.** Then the only day is the best day.
- Do the values fit in `int`? **Yes**: they are at most 10^9 in size, and we never add them up.

**Output.** 2 numbers on one line: the largest value, a space, and its first day.

**Process.** Read day 1 and call it the best. For each next day, read its value. If it is strictly bigger than the best, it becomes the new best, and we remember its day. At the end, print both.

> **Note:** You do not need to store the values. Each value is looked at once, compared, and then forgotten. That is why the memory stays tiny even for 50000 days.

## Coming Up With The Solution

Let us read Karamjit's register by hand.

**Example 1:** `3 -2 7 7 1` → `7 3`

Why this example? It is the first sample. The best changes once (3 to 7), and then a tie comes on day 4. The tie must **not** move the answer, so the day stays 3.

**Example 2:** `-8 -3 -5 -3` → `-3 2`

Why this example? It is the second sample, and every value is a loss. If you start `best` at 0, no value is ever bigger, and you print `0 0`: a value that is not even in the list.

**Example 3:** `1 2 3 10` → `10 4`

Why this example? The best is on the very last day. A loop that runs `while (i < n)` stops 1 round early and never reads 10.

**Example 4:** `5 5 5` → `5 1`

Why this example? All days are equal. With `>` the best never moves after day 1, which is exactly right. With `>=` it moves every day and ends on day 3.

**Observations.**

- The best must start as a real value from the list. Day 1 is the natural choice, because there is always at least 1 day.
- "First appearance" is decided by the comparison sign. `>` keeps the first, `>=` keeps the last.
- The day number is just the loop counter `i` at the moment the best changes.

### Brute force

Keep every value in a list. Find the largest with a library `max`. Then search the list from the start for that value, and print its place plus 1:

```text
READ n and all n values into a list
best ← max of the list
where ← first index of best in the list, plus 1
PRINT best, where
```

This is easy to trust, so we use it as a checker. But it needs a list (which we meet later), it keeps all 50000 values in memory, and it goes over them 2 times.

### Optimal

```text
READ n
READ best            (the value of day 1)
where ← 1
i ← 2
WHILE i ≤ n:
    READ x
    IF x > best:
        best ← x
        where ← i
    i ← i + 1
PRINT best, where
```

The 3 parts of the loop: the start is `i ← 2` (day 1 was read before the loop), the condition is `i ≤ n`, and the change is `i ← i + 1`. Inside, the `if` is the whole idea.

**A wrong turn: starting at 0.** "The best starts at 0, and anything bigger replaces it" sounds fine, and it works for most profit lists. It breaks when every day is a loss: 0 is never beaten, and the program prints `0 0`.

**Another wrong turn: `>=`.** It feels harmless, since a tie has the same value anyway. But the day also moves, so you get the **last** best day. `3 -2 7 7 1` prints `7 4`.

**A third wrong turn: `i < n`.** If you start `i` at 2 and loop while `i < n`, you read only `n - 2` more values, so the last day is skipped.

> **Note:** For a "best so far" loop, start the best at the first real value, not at a guess like 0 or 1000. A guess can be beaten by nothing, or can beat everything.

## Writing The Solution

Check these before you submit:

- Do you read day 1 **before** the loop and set `where = 1`?
- Does `i` start at 2, with the condition `i <= n`?
- Do you read exactly 1 value per round?
- Is the comparison `x > best`, strictly bigger?
- Do you update `where = i` inside the same `if`?
- Does `i` go up by 1 in every round, outside the `if`?
- Do you print `best`, a space, then `where`?

[[code-tabs]]

In Python and JavaScript the starter reads all words at once, so the value of day `i` is `data[i]`: day 1 is `data[1]`, because `data[0]` is `n`.

## Testing / Reflection

Let us dry-run the code on the first sample, `3 -2 7 7 1`.

[[visual:biggest-and-where-dry-run]]

| Day i | x | x > best? | best | where |
|---|---|---|---|---|
| 1 | 3 | (start) | 3 | 1 |
| 2 | -2 | no | 3 | 1 |
| 3 | 7 | yes | 7 | 3 |
| 4 | 7 | no (tie) | 7 | 3 |
| 5 | 1 | no | 7 | 3 |

Then `i` becomes 6, the loop stops, and `7 3` is printed.

**What is the time complexity?** O(n): 1 round per day, with 1 comparison each. The brute force is also O(n), but with 2 passes.

**What is the space complexity?** O(1): `n`, `i`, `x`, `best` and `where`. The brute force needs O(n) for the list.

**Interesting observations.**

- The same loop finds the **smallest** value if you flip the sign to `x < best`.
- To get the **last** best day on purpose, `>=` is exactly the right sign. The sign is a choice, so read the tie rule in the statement.

**Common mistakes.**

- `best = 0` at the start, which fails when all values are negative.
- `>=` instead of `>`, which gives the last day of a tie.
- `while (i < n)`, which skips the last day.
- Forgetting `where = i`, so the day stays 1.
- Putting `i++` inside the `if`, so the loop gets stuck on a day that is not better.

> **Note:** Always test a "best so far" loop with 3 small lists: all values equal, all values negative, and the best on the last day. Those 3 catch almost every bug here.

**Related problems.** `gcd-by-remainder` also updates 2 variables together in each round. `fibonacci-mod` keeps 2 values from the last rounds, a close cousin of keeping "the best so far".

**Interview follow-up.** Print the largest **and** the second largest value. Keep `best` and `second`. When a value beats `best`, the old `best` becomes `second`. Else, if it beats `second`, it becomes `second`. Ask whether a repeat of the largest value counts as the second largest.

**Start the best at day 1, replace it only on a strictly bigger value, remember the day, and read every day with `i <= n`.**
