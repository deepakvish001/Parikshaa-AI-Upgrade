## Problem

**The hostel Wi-Fi gives Bhimrao `L` bytes for the night (0 ≤ L ≤ 10^15). His app downloads `n` videos in order (1 ≤ n ≤ 10^5, each of 1 to 10^9 bytes). It stops at the first video that does not fit in what is left. Print how many videos were downloaded and their total size.**

```text
Input:  1000 5
        300 450 200 100 50
Output: 3 950
```

The loop runs while things go well, and it ends at the first value that breaks the rule. It is `break` again, but this time the test looks ahead: it asks what **would** happen if we added the next value.

## Understand The Problem

**Input.** Line 1 has `L` and `n`. Line 2 has the `n` sizes, in the order of the queue. The starter has read `L` and `n`. You read the sizes inside your loop.

- Can `L` be 0? **Yes.** Every video has at least 1 byte, so nothing fits, and the answer is `0 0`.
- Can every video fit? **Yes.** Then the loop ends in the normal way after `n` rounds.
- Can a video fit exactly, so that the total becomes equal to `L`? **Yes.** "Fits" means `total + x <= L`, so equal is allowed.
- If a video does not fit, can a later, smaller one still be downloaded? **No.** The app stops at the first video that does not fit. This rule makes it a `break` problem, not a `continue` problem.
- How big can the total get? Up to 10^5 × 10^9 = 10^14. That is far more than 2^31 − 1, which is about 2.1 × 10^9. So `total` and `L` must be 64-bit. Each single size still fits in an `int`.

**Output.** One line: the count, a space, and the total size in bytes.

> **Note:** Test before you add. First check `if (total + x > L) break;`, and only then add. If you add first and check after, the video that crosses the limit is already inside `total`.

## Coming Up With The Solution

Keep 2 boxes, `count = 0` and `total = 0`. For each video, read its size `x`. If `total + x > L`, the video does not fit: `break`. Otherwise add `x` to `total` and 1 to `count`. After the loop, print both. The boxes keep their last good values, because the video that did not fit was never added.

**Example 1:** `L = 1000`, sizes `300 450 200 100 50` → `3 950`

Why this example? It is the first sample. The totals go 300, 750, 950. Then 950 + 100 = 1050 is more than 1000, so we `break`. The last video, 50, would fit (950 + 50 = 1000), but the app has already stopped. Code with `continue` would wrongly print `4 1000`.

**Example 2:** `L = 3000000000`, sizes `900000000 800000000 700000000 600000000 500000000` → `4 3000000000`

Why this example? It is the second sample, and it tests 2 things. After 4 videos the total is exactly `L`, which is allowed. And the total passes the `int` limit after the 3rd video, so an `int` total breaks here.

**Example 3:** `L = 0`, sizes `5 1 2` → `0 0`

Why this example? The `break` comes in the very first round. `count` and `total` keep their starting values, and that is the right answer. No special case is needed.

**Example 4:** `L = 10`, sizes `6 5 4 1` → `1 6`

Why this example? After the first video, 6 + 5 = 11 does not fit, so we stop with `1 6`. A `continue` version skips 5, takes 4 (total 10) and skips 1, so it prints `2 10`. A version that adds first prints `2 11`.

| L | Sizes | Stops at | Count | Total |
|---|---|---|---|---|
| 1000 | 300 450 200 100 50 | 100 | 3 | 950 |
| 3000000000 | 900000000 800000000 700000000 600000000 500000000 | 500000000 | 4 | 3000000000 |
| 0 | 5 1 2 | 5 | 0 | 0 |
| 10 | 6 5 4 1 | 5 | 1 | 6 |

**Observations.**

- Once a video does not fit, the loop must end. The rest of the line is never read, which is fine because the program ends right after the loop.
- `total` never goes above `L`, because we check before every add.
- `count` is the number of rounds that reached the add.

### Brute force

Read all the videos, with no `break`. Keep a flag `stopped`. At the first video that does not fit, set `stopped` to true. Add a video only while `stopped` is false.

```text
READ L, n
count ← 0
total ← 0
stopped ← false
REPEAT n TIMES:
    READ x
    IF NOT stopped AND total + x > L THEN stopped ← true
    IF NOT stopped THEN
        total ← total + x
        count ← count + 1
PRINT count, total
```

It is correct, because the flag never turns off again. But it reads every size, even after the answer is fixed, and every round has to look at the flag.

### Optimal

```text
READ L, n
count ← 0
total ← 0
REPEAT n TIMES:
    READ x
    IF total + x > L THEN BREAK
    total ← total + x
    count ← count + 1
PRINT count, total
```

**A wrong turn: adding first.** `total += x; count++; if (total > L) break;` looks almost the same. But the video that crosses the limit is added before the check. For the first sample it prints `4 1050`.

**Another wrong turn: `continue` instead of `break`.** Then a video that does not fit is skipped, and the loop goes on. A later small video still gets added. For the first sample it prints `4 1000`. That answers a different question: "skip what does not fit".

> **Note:** If `total` is an `int`, the second sample breaks. After 3 videos the total should be 2400000000, but an `int` wraps it to a negative number. A negative total is less than `L`, so the loop goes on happily and prints nonsense. Use `long long` in C and C++ (print with `%lld` in C) and `long` in Java.

## Writing The Solution

Check these before you submit:

- Are `L` and `total` 64-bit?
- Do `count` and `total` start at 0, before the loop?
- Is the test `total + x > L`, with `>` and not `>=`?
- Does the test come before the add?
- Is it `break`, not `continue`?
- Do the 2 samples print `3 950` and `4 3000000000`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:data-limit-dry-run]]

| x | total + x | Fits in 1000? | count | total |
|---|---|---|---|---|
| 300 | 300 | yes | 1 | 300 |
| 450 | 750 | yes | 2 | 750 |
| 200 | 950 | yes | 3 | 950 |
| 100 | 1050 | no, `break` | 3 | 950 |

The size 50 is never read. We print `3 950`.

**What is the time complexity?** O(n) in the worst case, when every video fits. When an early video does not fit, the loop stops early. The brute force always does `n` rounds.

**What is the space complexity?** O(1): just `L`, `n`, `x`, `count` and `total`.

**Interesting observations.**

- What is left of the limit is `L - total`. The video that stopped the loop was bigger than that.
- If the app could choose any videos, taking the smallest ones first would fit the most. That needs sorting, which comes in a later chapter. Here the order is fixed.

**Common mistakes.**

- Adding the video that crosses the limit.
- Using `continue`, so later smaller videos are added.
- Using `>=`, so a video that fills `L` exactly is refused.
- Keeping `total` in an `int`, so it overflows past about 2.1 × 10^9.

> **Note:** Always test a case where the total becomes exactly equal to the limit. It is the line between `>` and `>=`.

**Related problems.** `pin-three-tries` also stops a loop for one of 2 reasons and decides after the loop. `first-equal-neighbours` is another `break` search, where the test compares a value with the one before it.

**Interview follow-up.** The app changes its rule: it now skips a video that does not fit and tries the next one. What changes in your code? Only one keyword: `break` becomes `continue`. The wrong turn above becomes the right answer, and now the whole line must be read.

**Check `total + x > L` before you add, `break` at the first video that does not fit, and keep `L` and `total` in 64 bits.**
