## Problem

**Given `a`, `b` and `k` (1 ≤ a ≤ b ≤ 10^6, 1 ≤ k ≤ 10^6), count the whole numbers from `a` to `b`, both included, that are divisible by `k`. Use a for loop with an `if` inside.**

```text
Input:  10 30 7
Output: 3
```

This is the "loop plus a decision" pattern from the lesson. The loop walks a range, the `if` asks one question about each number, and a counter remembers how many times the answer was yes.

## Understand The Problem

**Input.** One line with `a`, `b` and `k`. The starter has already read all 3.

- Are `a` and `b` themselves checked? **Yes.** The range includes both ends.
- Can `k` be bigger than `b`? **Yes.** Then no ticket in the range can be a multiple of `k`, and the answer is 0.
- Can `k` be 1? **Yes.** Every number is divisible by 1, so the answer is `b − a + 1`.
- Can the count pass an `int`? No. It is at most 10^6.

**Output.** One line with one number: the count. It can be 0.

**Process.** Start a counter at 0. For each number `i` from `a` to `b`, if `i % k == 0`, add 1 to the counter. Print the counter.

> **Note:** `i % k == 0` means "`k` divides `i` with nothing left over". For `i = 21` and `k = 7`, 21 % 7 is 0, so 21 counts. For `i = 22` it is 1, so 22 does not.

## Coming Up With The Solution

Let us count a few ranges by hand.

**Example 1:** `10 30 7` → `3`

Why this example? It is the first sample. The multiples of 7 are 7, 14, 21, 28, 35, and so on. Only 14, 21 and 28 lie between 10 and 30. Note that 7 is a multiple too, but it is below `a`, so it must not count. A loop that starts at 0 out of habit would count 0 and 7 as well and print 5.

**Example 2:** `1 20 5` → `4`

Why this example? It is the second sample, and here `b` itself is a multiple: 5, 10, 15, 20. A loop with `i < b` never looks at 20 and prints 3. Whenever an end of the range is a multiple, the end check matters.

**Example 3:** `8 8 7` → `0`

Why this example? A range of one number that is not a multiple. The loop runs exactly 1 round, the `if` is false, and the counter stays 0. This also breaks a tempting shortcut: "start at `a` and jump by `k`, counting the jumps". That loop visits 8, counts 1, and is wrong, because 8 is not a multiple of 7.

**Example 4:** `15 34 7` → `2`

Why this example? Only 21 and 28 count. The jump-by-`k` shortcut visits 15, 22 and 29, counts 3, and is wrong again. But notice that on both samples the shortcut gives the right answer by luck. Samples do not prove a loop is right.

**Observations.**

- The number of rounds is `b − a + 1`, at most 10^6. That is small, so checking every number is fine.
- Only the `if` decides. The loop itself must visit every number from `a` to `b`, no more and no less.
- Jumping by `k` is a good idea only if you start on a multiple of `k`. Starting at `a` is not that.

### Brute force

Here our main loop is already simple, so for a check we take a different path: walk the multiples of `k` themselves, and keep the ones that are at least `a`.

```text
count ← 0
m ← k
WHILE m ≤ b:
    IF m ≥ a THEN count ← count + 1
    m ← m + k
PRINT count
```

It visits `b / k` numbers instead of `b − a + 1`. It is not slower here, but it comes from a different idea, so when both agree on many tests we can trust both.

### Optimal

The loop that the problem asks for:

```text
READ a, b, k
count ← 0
FOR i FROM a TO b:
    IF i % k == 0 THEN count ← count + 1
PRINT count
```

At most 10^6 rounds, each with one `%` and one compare. That is quick in every language.

**A wrong turn: `i < b`.** It skips ticket `b`. For `1 20 5` the answer drops from 4 to 3. Count the rounds: `i = a; i <= b` runs `b − a + 1` rounds, and `i < b` runs one fewer.

**Another wrong turn: starting at 0.** Many loops start at 0, so the fingers type `i = 0` on their own. Here that also counts 0 itself (0 % k is always 0) and every multiple below `a`. For `10 30 7` it prints 5.

**A third wrong turn: jumping by `k` from `a`.** `for (i = a; i <= b; i += k) count++;` counts how many jumps fit, not how many multiples there are. It works only when `a` is itself a multiple of `k`.

> **Note:** A step bigger than 1 only lands on the numbers you want if the start is one of them. Fix the start first, or check every number with an `if`.

## Writing The Solution

Check these before you submit:

- Does `count` start at 0?
- Does the loop start at `a`, not 0 or 1?
- Does it use `i <= b`, so that `b` is checked?
- Is the test exactly `i % k == 0`?
- Do you print the count even when it is 0?
- Does `1 20 5` print 4, and `8 8 7` print 0?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `10 30 7`.

[[visual:count-multiples-dry-run]]

| i | i % 7 | count after |
|---|---|---|
| 10 to 13 | not 0 | 0 |
| 14 | 0 | 1 |
| 15 to 20 | not 0 | 1 |
| 21 | 0 | 2 |
| 22 to 27 | not 0 | 2 |
| 28 | 0 | 3 |
| 29, 30 | not 0 | 3 |

The loop runs 21 rounds, the counter moves 3 times, and 3 is printed.

**What is the time complexity?** O(b − a): one round per number in the range. The brute force walk of multiples is O(b / k).

**What is the space complexity?** O(1): just `a`, `b`, `k`, `i` and `count`.

**Interesting observations.**

- There is a formula with no loop: `b / k − (a − 1) / k`, using whole-number division. For `10 30 7` it is 4 − 1 = 3. It answers even for ranges of 10^18 numbers, where no loop can.
- The counter only grows when the `if` is true, so the answer is never more than the number of rounds.

**Common mistakes.**

- `i < b`, which skips the last ticket.
- Starting at 0 or 1 instead of `a`.
- Jumping by `k` from a start that is not a multiple.
- Writing `i / k == 0` instead of `i % k == 0`.
- Starting `count` at 1.

> **Note:** For counting problems, always test a range where both ends are multiples and a range where neither is. They catch different bugs.

**Related problems.** `sum-of-squares-for` walks 1 to `n` with a running total instead of a counter. `smallest-and-largest-of-n` walks `n` values and keeps 2 results at once.

**Interview follow-up.** What if `a` and `b` can be up to 10^18? A loop of that size never finishes, so you must use the formula `b / k − (a − 1) / k` with 64-bit numbers. The loop is still useful: use it on small ranges to test that your formula is right.

**Loop over every number from `a` to `b` with `<=`, count it when `i % k == 0`, and start the counter at 0.**
