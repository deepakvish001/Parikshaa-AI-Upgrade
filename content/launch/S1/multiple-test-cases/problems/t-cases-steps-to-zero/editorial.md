## Problem

**Tashi in Leh has an old calculator game with 2 buttons. The screen shows a number `n`. The button `−1` lowers it by 1. The button `÷k` divides it by `k`, but it works only when `k` divides the number exactly. Tashi plays `t` rounds (1 ≤ t ≤ 10^4), each with its own `n` and `k` (0 ≤ n ≤ 10^18, 2 ≤ k ≤ 10^18). For each round, print the least number of presses that brings the screen to 0.**

```text
Input:  4
        59 3
        10 10
        0 5
        7 2
Output: 8
        2
        0
        5
```

This problem has 2 lessons in one. The first is the multi-case shape you know: read `t`, solve each round alone, and print one line per round. The second is new: a rule that sounds obvious ("divide whenever you can") must be checked before we trust it, and the plain way of following it can be far too slow. We will fix both, step by step.

## Understand The Problem

**Input.** Line 1 has `t`. Then come `t` lines, each with 2 numbers `n k`. The starter is empty, so you read everything yourself.

Let us ask the careful questions first.

- Can `n` already be 0? **Yes.** Then no press is needed, and the answer is 0.
- Can the `÷k` button be pressed when `k` does not divide `n`? **No.** For `n = 59` and `k = 3` it does nothing, because 59 is not a multiple of 3.
- Is `n = 0` ever divided? It does not matter: we stop as soon as the screen shows 0.
- Can `k` be bigger than `n`? **Yes.** Then `k` never divides `n` (unless `n` is 0), and the only way down is `−1`, again and again: `n` presses.
- How big can the answer be? With `n = 10^18 − 1` and `k = 10^18`, the answer is 10^18 − 1. That needs 64 bits. So do `n` and `k`.

**Output.** `t` lines, one number on each: the least number of presses for that round.

> **Note:** In C and C++ use `long long` for `n`, `k` and the count (with `%lld` in C), in Java `long`, and in JavaScript `BigInt`, because the numbers pass 2^53.

## Coming Up With The Solution

Start with small numbers and press buttons by hand.

**Example 1:** `n = 59, k = 3` → `8`

Why this example? It is the first round of the first sample, and it needs both buttons several times. 59 is not a multiple of 3, so we press `−1` until it is: 59, 58, 57. That is 2 presses. Then `÷3` gives 19 (3 presses so far). 19 is not a multiple of 3: press `−1` once to 18, then `÷3` to 6 (5 presses). 6 is a multiple of 3: `÷3` gives 2 (6 presses). 2 is not a multiple of 3, and the next multiple below is 0, so 2 more presses of `−1` (8 presses).

| Screen | Press | Count |
|---|---|---|
| 59 | `−1` 2 times | 2 |
| 57 | `÷3` | 3 |
| 19 | `−1` 1 time | 4 |
| 18 | `÷3` | 5 |
| 6 | `÷3` | 6 |
| 2 | `−1` 2 times | 8 |

**Example 2:** `n = 10, k = 10` → `2`

Why this example? `k` equals `n`. One `÷10` gives 1, and one `−1` gives 0. It reminds us that a division is a press, and it must be counted.

**Example 3:** `n = 0, k = 5` → `0`

Why this example? Nothing to do. The loop must not run even once, and the answer printed is 0, not an empty line.

**Example 4:** `n = 7, k = 2` → `5`

Why this example? With `k = 2`, every odd number needs one `−1` first. 7 → 6 → 3 → 2 → 1 → 0. That is 5 presses: 3 of `−1` and 2 of `÷2`.

**The rule we followed.** In every example we did the same thing:

1. Press `−1` exactly `n % k` times. That brings `n` down to the nearest multiple of `k` at or below it.
2. If the screen is not 0 yet, press `÷k` once.
3. Repeat.

**But is it always best?** Two doubts are worth checking.

*Doubt 1: maybe we should subtract more, past the nearest multiple?* Suppose `m` is a multiple of `k` and `m > 0`. One choice is: press `÷k` now, reaching `m / k`, for 1 press. The other choice is: press `−1` `k` times to reach the next multiple `m − k`, then `÷k` to reach `m / k − 1`, for `k + 1` presses. But from `m / k` we can reach `m / k − 1` with a single `−1`. So the first choice gets to the same place in 2 presses, and `2 ≤ k + 1` since `k ≥ 2`. Going further down before dividing never helps.

*Doubt 2: maybe we should never divide, and just subtract to 0?* From a multiple `m > 0`, subtracting to 0 costs `m` presses. Dividing first costs 1 press and leaves `m / k`, which can always be finished with at most `m / k` more presses. Since `1 + m / k ≤ m` whenever `m ≥ 2` and `k ≥ 2`, dividing is never worse. The case `m = 1` cannot happen here, because a multiple of `k ≥ 2` that is above 0 is at least 2.

And before the nearest multiple, there is no choice at all: `÷k` does nothing until the screen is a multiple of `k`, so we must press `−1` until it is. That makes the whole rule forced or best at every step. This kind of rule, "make the best local choice each time", is called a **greedy** rule, and we have just checked that it is safe here.

> **Note:** "Greedy works" is a claim, not a fact. Here we checked it with 2 small arguments: subtracting past a multiple never helps, and dividing at a multiple is never worse. Always look for such a reason, or test the rule against a slow, sure method.

**Observations.**

- Each pass of the loop either ends the round or divides `n` by `k`. Dividing by at least 2 makes `n` at least halve, so the loop runs at most about 60 times for `n ≤ 10^18`.
- The count is the sum of all the remainders `n % k`, plus one for every division.
- If `k > n`, the first remainder is `n` itself, and the loop ends at once with the answer `n`.

**How big can one answer be?** Never more than `n`. Pressing `−1` all the way down always works and costs `n` presses, and the rule above is never worse than that, by Doubt 2. So the answer is at most 10^18, which fits in a signed 64-bit number (its limit is about 9.2 × 10^18). The count `steps` can be added to safely, with no overflow, as long as it is 64-bit from the start.

**Why the rounds do not disturb each other.** Each round has its own `n` and `k`, and the loop changes `n` as it works. After the round, `n` is 0. That is fine, because the next round reads a new `n`. The only value that could leak is `steps`, so it must be set to 0 at the start of every round, inside the loop over the rounds.

### Brute force

Follow the same rule, but press one button per round of the loop.

```text
READ t
REPEAT t TIMES:
    READ n, k
    steps ← 0
    WHILE n > 0:
        IF n mod k = 0 THEN n ← n / k
        ELSE n ← n − 1
        steps ← steps + 1
    PRINT steps
```

It is correct, because it makes the same choices as the greedy rule. It is also a good checker, because it is so literal: one loop round, one press.

But the number of loop rounds is the answer itself. For `n = 10^18 − 1` and `k = 10^18`, that is 10^18 rounds. Even at 10^9 rounds per second, that is more than 30 years. The `−1` presses are the problem: there can be very many of them in a row.

### Optimal

Do all the `−1` presses of one stretch at once. The count of them is simply `n % k`, so we add it to the count and subtract it from `n` in one step.

```text
READ t
REPEAT t TIMES:
    READ n, k            (all 64-bit)
    steps ← 0
    WHILE n > 0:
        r ← n mod k
        steps ← steps + r
        n ← n − r
        IF n > 0 THEN
            n ← n / k
            steps ← steps + 1
    PRINT steps
```

Now each loop round handles one whole stretch of `−1` presses plus one `÷k`. There are at most about 60 rounds per case.

**A wrong turn: one press per round.** This is the brute force above, and it is easy to write by accident. On small tests it passes. On a round like `999999999999999999 1000000000000000000` it runs about 10^18 times and gets **Time limit exceeded**. The fix is not a faster computer; it is adding `n % k` in one step.

**Another wrong turn: forgetting to count the division.** After `n /= k`, it is easy to forget `steps += 1`. Then only the `−1` presses are counted. For `10 10` the answer comes out as 1 instead of 2.

**A third wrong turn: one count for all rounds.** If `steps = 0` is written once, above the loop over the rounds, round 2 starts from round 1's answer. On the first sample it prints 8, 10, 10, 15 instead of 8, 2, 0, 5.

> **Note:** The check `if (n > 0)` before dividing matters. When `n % k` brings `n` to 0, we are done, and pressing `÷k` on 0 would add a press for nothing.

## Writing The Solution

Before you submit, go through this list.

- Do you read `t`, then exactly 2 numbers per round?
- Are `n`, `k` and `steps` 64-bit?
- Is `steps = 0` set inside the loop over the rounds?
- Do you add `n % k` in one step, instead of a loop of single `−1` presses?
- Do you count the `÷k` press with `steps += 1`?
- Do you divide only when `n > 0` after the subtraction?
- Does `n = 0` print 0?
- In C, do you use `%lld`; in JavaScript, `BigInt`?

**Why `if (n > 0)` and not `if (n % k == 0)`?** After `n -= r`, the screen is always a multiple of `k`, so testing `n % k == 0` would always be true, even when `n` is 0. The only question left is whether we are already done. That is what `n > 0` asks.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:steps-zero-dry-run]]

| Round | n, k | Loop passes (n after each pass) | Steps |
|---|---|---|---|
| 1 | 59, 3 | 19, 6, 2, 0 | 2 + 1, then 1 + 1, then 0 + 1, then 2 = 8 |
| 2 | 10, 10 | 1, 0 | 0 + 1, then 1 = 2 |
| 3 | 0, 5 | none | 0 |
| 4 | 7, 2 | 3, 1, 0 | 1 + 1, then 1 + 1, then 1 = 5 |

Look at round 1's third pass: `n = 6`, `6 % 3 = 0`, so nothing is subtracted and we divide straight away. The rule handles a multiple just as well as a non-multiple.

Now 2 rounds from the second sample:

- `1000000000000000000 10`: every remainder is 0 until the screen shows 1. That is 18 divisions, and then 1 press of `−1`, so 19 presses.
- `1000000000000000000 999999999999999999`: `n % k = 1`, so 1 press brings it to 999999999999999999. Then `÷k` gives 1, and one more `−1` gives 0. That is 3 presses.

**How we checked it.** The brute force presses one button at a time, so it is slow but very hard to get wrong. We ran it against the fast code on many random rounds with answers small enough for the brute force to finish. They always agree.

**What is the time complexity?** Each loop pass either finishes the round or divides `n` by `k ≥ 2`. So there are at most about log₂(10^18) + 1, which is about 61, passes per round. In total that is O(t × log_k n), at most about 6 × 10^5 passes for 10^4 rounds. The brute force is O(answer) per round, which can be 10^18.

**What is the space complexity?** O(1): only `n`, `k`, `r` and `steps` for the current round.

**Interesting observations.**

- The answer is the sum of the digits of `n` written in base `k`, plus the number of digits minus 1. For 59 in base 3, the digits are 2, 0, 1, 2, which add up to 5, and there are 4 digits, so 5 + 3 = 8.
- When `k = 10`, the answer is the digit sum of `n` plus (the number of digits − 1). For 1000 that is 1 + 3 = 4.
- The bigger `k` is, the fewer passes the loop makes, but the bigger each remainder can be. That is why adding `n % k` at once matters most for big `k`.

**Common mistakes.**

- Pressing `−1` one at a time, which is far too slow for big remainders.
- Forgetting to count the division press.
- Making `steps` once, before all the rounds.
- Keeping `n`, `k` or `steps` in an `int`.
- Dividing when `n` is already 0, which adds a press too many.

> **Note:** For a quick self-test, try a round where `k > n` (the answer must be `n`), a round where `n` is a power of `k` (the answer is the power plus 1), and `n = 0`.

**Related problems.** `halve-to-one` also counts how many times a number can be divided. `t-cases-cheapest-total` is another multi-case problem where a short rule is first checked on small cases. `t-cases-reverse-each` works digit by digit, which is base 10 of the same idea.

**Interview follow-up.** What if the game also had a `+1` button? Then going **up** to the next multiple of `k` can be cheaper, for example when `n % k` is close to `k`. At each step you would compare the 2 ways to reach a multiple. That needs more care, and a slow checker becomes even more useful.

**For each round, start a fresh 64-bit `steps = 0`, add `n % k` presses in one step, count each `÷k` as 1 press, and stop when `n` reaches 0.**
