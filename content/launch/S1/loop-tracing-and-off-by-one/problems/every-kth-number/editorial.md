## Problem

**Print `k`, `2k`, `3k`, … for every multiple of `k` that is at most `n`, on one line with single spaces. If `k` > `n`, print an empty line.**

```text
Input:  12 3
Output: 3 6 9 12
```

The loop here does not move by 1. It jumps by `k`. That makes the edges easier to get wrong, because you cannot just look at the last value and see it. The first value must be `k`, not 0. The last value must be the biggest multiple that is at most `n`, and that is `n` itself whenever `k` divides `n`.

## Understand The Problem

**Input.** One line with 2 whole numbers, `n` and `k`. The starter has already read them into `int` variables called `n` and `k`.

- Can `k` be 1? **Yes.** Then every sapling from 1 to `n` is printed.
- Can `k` be equal to `n`? **Yes.** Then only `n` is printed.
- Can `k` be bigger than `n`? **Yes.** Then no number is printed, and the output is an empty line.
- Is 0 ever printed? **No.** Saplings are numbered from 1. The first one printed is sapling `k`.
- How many numbers at most? 100000, because `n / k` ≤ 100000.

**Output.** One line. The numbers go from small to big, with exactly 1 space between two numbers. For `10 4` the line is `4 8`.

**Process.** Let `m` start at `k`. While `m` is at most `n`, print `m` and add `k` to it. Print the space before every number except the first one.

> **Note:** There are exactly `n / k` numbers to print, with whole-number division. For `12 3` that is 4 numbers; for `10 4` it is 2; for `5 7` it is 0. Count the numbers in your output and compare.

## Coming Up With The Solution

Let us walk along Kamala's row and pick the saplings by hand.

**Example 1:** `12 3` → `3 6 9 12`

Why this example? It is the first sample, and `k` divides `n`. The last sapling of the row, 12, is a multiple, so it must be printed. A loop with `m < n` stops at 9.

**Example 2:** `10 4` → `4 8`

Why this example? Here `k` does not divide `n`. The loop ends because the next value, 12, is past 10. This shows that the last printed value is not always `n`.

**Example 3:** `5 7` → (empty line)

Why this example? The first multiple, 7, is already past 5. The loop must run 0 rounds. The program still prints the end of the line, so the output is 1 empty line.

**Example 4:** `1000000 10` → `10 20 30 … 1000000`

Why this example? It is the most numbers allowed: 100000 of them. The loop is fast, but the output is long, so it should be built and printed in one go.

**Observations.**

- The first value is `k`, so the start is `m = k`.
- The step is `k`, so the update is `m += k`.
- The last value must be allowed to be `n`, so the condition is `m <= n`.
- When `k` > `n`, the condition `k <= n` is false at once. The loop runs 0 rounds by itself. No special `if` is needed.

### Brute force

The most literal way is to look at every sapling and test it:

```text
READ n, k
picked ← empty list
FOR s FROM 1 TO n (both included):
    IF s MOD k = 0:
        ADD s TO picked
PRINT picked, joined by single spaces
```

It looks at all `n` saplings, even though only `n / k` of them are picked. When `k` is large, most of its rounds do nothing. It is still a good check, because it does not depend on getting the start and the step right.

### Optimal

Jump from one multiple to the next:

```text
READ n, k
first ← true
m ← k
WHILE m <= n:
    IF NOT first: PRINT " "
    PRINT m
    first ← false
    m ← m + k
PRINT end of line
```

In C, C++, Java and JavaScript the loop line is `for (int m = k; m <= n; m += k)`. In Python it is `for m in range(k, n + 1, k)`. The loop does exactly `n / k` rounds.

**A wrong turn: `m < n`.** It passes the second sample, `10 4`, because 10 is not a multiple of 4. It fails the first sample, `12 3`: it prints `3 6 9` and loses 12. This is the sneaky kind of off-by-one that hides on half of the inputs.

**Another wrong turn: starting at 0.** Many loops start at 0, so `m = 0` feels normal. But 0 is a multiple of every number, so it gets printed: `0 4 8`. There is no sapling 0 in Kamala's row. Ask the first-value question: is the first number I print really the first sapling I want?

**A third wrong turn: counting rounds.** Some write `for i in range(1, n // k)` and print `i * k`. The rounds should be 1 to `n / k`, both included, but `range` stops before `n // k`. The last multiple is always lost.

> **Note:** For a loop that jumps, trace the last 2 rounds, not only the first ones. The bug in `m < n` shows only on the very last round.

## Writing The Solution

Check these before you submit:

- Does `m` start at `k`, not at 0 or 1?
- Is the condition `m <= n`?
- Does `m` grow by `k` each round?
- Is there exactly 1 space between numbers, and none before the first?
- Does `5 7` print an empty line, and `7 7` print `7`?
- In Python, is it `range(k, n + 1, k)`?

[[code-tabs]]

The C and C++ tabs print as they go and use a `first` flag for the spaces. The Java tab collects the line in a `StringBuilder`, and the Python and JavaScript tabs collect a list and join it with spaces. All of them print the end of the line after the loop, even when it ran 0 rounds.

## Testing / Reflection

Let us dry-run the code on the first sample, `12 3`.

[[visual:kth-dry-run]]

| Round | m | m <= 12? | line so far |
|---|---|---|---|
| 1 | 3 | yes | 3 |
| 2 | 6 | yes | 3 6 |
| 3 | 9 | yes | 3 6 9 |
| 4 | 12 | yes | 3 6 9 12 |
| – | 15 | no: stop | 3 6 9 12 |

The 4th round is the one that `m < n` would skip, because `12 < 12` is false. With `m <= n` it runs, and 12 is printed.

> **Note:** The invariant is: "the line so far holds every multiple of `k` that is smaller than `m`". At the start `m = k`, and there is no positive multiple of `k` below `k`, so the empty line is right. When the loop stops, `m` is past `n`, so the line holds every multiple up to `n`.

**What is the time complexity?** O(n / k): 1 round per printed number. The brute force is O(n), because it looks at every sapling. Here `n / k` is at most 100000, so both are fast, but the jump loop does far less work when `k` is large.

**What is the space complexity?** O(1) for the C and C++ tabs, which print as they go. The tabs that build the line first use space for the output, O(n / k).

**Interesting observations.**

- The number of printed values is `n / k` with whole-number division. This is the "how many multiples" formula, and it is a quick check of the loop.
- The last printed value is `(n / k) × k`. That equals `n` exactly when `n % k == 0`.
- A loop that runs 0 rounds is normal. The right start and condition handle the empty case with no extra code.

**Common mistakes.**

- Writing `m < n`, which loses `n` when `k` divides `n`.
- Starting at `m = 0`, which prints a 0.
- Stepping `m++` instead of `m += k`, which prints every number.
- Putting a space after the last number and then worrying about it. The judge ignores trailing spaces, but a space before the first number is real content and is wrong.
- Printing nothing at all when `k` > `n`, instead of an empty line.

**Related problems.** `inclusive-seat-range` uses a step of 1 from `f` to `l` and asks for the count and the sum. `fix-the-sum-loop` gives you a loop with the wrong limit to find and fix.

**Interview follow-up.** How would you print the multiples of `k` from big to small, the largest one first? Start at `(n / k) × k`, keep going while `m >= k`, and step with `m -= k`. Trace `10 4`: start at 8, then 4, then stop at 0.

**For a jumping loop, ask the first value (`k`, not 0) and the last value (up to and including `n`): `for m = k; m <= n; m += k`.**
