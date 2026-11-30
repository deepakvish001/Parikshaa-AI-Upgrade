## Problem

**Farhan has `n` mangoes (0 ≤ n ≤ 10^9) and each box holds `k` mangoes (1 ≤ k ≤ 10^6). Print how many boxes he needs, which is ceil(n / k), using whole numbers only.**

```text
Input:  23 6
Output: 4
```

The last box may be only partly full, but it is still a box. So we must round **up**, not down. The lesson gave us a whole-number tool for exactly this: `(n + k - 1) / k`.

## Understand The Problem

**Input.** One line with 2 whole numbers, `n` and `k`. The starter has already read them into `int` variables.

- Can `n` be 0? **Yes.** No mangoes means no boxes, so the answer is 0.
- Can `k` be 0? **No.** `k` is at least 1, so we never divide by zero.
- Can `n` be smaller than `k`? **Yes.** 5 mangoes with boxes of 6 still need 1 box.
- How big can `n + k - 1` get? At most 10^9 + 10^6 − 1 = 1000999999. The biggest `int` is 2147483647, so `int` is enough here.

**Output.** One whole number: the count of boxes.

**Process.** Fill boxes one by one. Every full box takes `k` mangoes. If some mangoes are left at the end, they need one more box. We want the count without a loop and without decimals.

> **Note:** "Round up" is called **ceil**. Whole-number division `n / k` in C, C++ and Java gives the **floor**: it keeps only the full boxes and throws the leftover away. That is why plain `n / k` is not enough.

## Coming Up With The Solution

Let us work out a few cases by hand.

**Example 1:** `23 6` → `4`

Why this example? It is the first sample. 3 full boxes take 18 mangoes, and 5 are left. Those 5 need a fourth box. Floor division gives 23 / 6 = 3, which is one box short.

**Example 2:** `36 12` → `3`

Why this example? It is the second sample, and here `n` is an exact multiple of `k`. 3 boxes are full and nothing is left. A program that "always adds 1" prints 4, one box too many.

**Example 3:** `0 6` → `0`

Why this example? No mangoes at all. The answer is 0, not 1. The formula gives (0 + 5) / 6 = 0, which is right.

**Example 4:** `1000000000 1000000` → `1000`

Why this example? These are the largest values. The sum inside the formula is 1000999999, which still fits in `int`. It is also an exact multiple, a place where many wrong formulas slip.

**Observations.**

- If `n` is a multiple of `k`, the answer is exactly `n / k`.
- If it is not, the answer is `n / k + 1`.
- So the answer depends on whether there is a leftover. We have not learnt `if` yet, so we need one formula that works in both cases.
- Adding `k − 1` before dividing does that. A leftover of 1 or more is pushed past the next multiple of `k`. A leftover of 0 is pushed only up to `k − 1` more, which never reaches the next multiple.

### Brute force

Do what Farhan does in the orchard: open a box, put `k` mangoes in, and repeat while loose mangoes remain.

```text
boxes ← 0
packed ← 0
WHILE packed < n:
    boxes ← boxes + 1
    packed ← packed + k
PRINT boxes
```

This is easy to trust, but it needs a loop, which comes later in S1. For `n` = 10^9 and `k` = 1 it would run 10^9 times, which is far too slow. We use it only as a checker on small tests.

### Optimal

```text
READ n, k
padded ← n + k − 1
boxes  ← padded / k      (whole-number division)
PRINT boxes
```

Check it on the sample: padded = 23 + 5 = 28, and 28 / 6 = 4. On the exact case: padded = 36 + 11 = 47, and 47 / 12 = 3. Both are right.

**A wrong turn.** `n / k + 1`. It looks like "the full boxes, plus one for the rest". It is right for 23 and 6. But for 36 and 12 it gives 4, and for 0 mangoes it gives 1. It adds a box even when nothing is left over.

**Another wrong turn.** `(n + k) / k`. This one adds `k` instead of `k − 1`. That pushes every number past the next multiple, including exact multiples. In fact `(n + k) / k` is always the same as `n / k + 1`, so it fails on the same tests.

> **Note:** `ceil((double) n / k)` also gives the right answer here, because these values are small enough for a `double` to be exact. But it brings decimals in where none are needed, and it needs `<cmath>`. The whole-number formula is exact for every size, as long as `n + k − 1` fits in the type.

## Writing The Solution

Check these before you submit:

- Do I add `k - 1`, not `k` and not 1?
- Do I divide with whole-number division (`//` in Python, `Math.floor` in JavaScript)?
- Does `0 6` give 0?
- Does an exact multiple, like `36 12`, give 3 and not 4?
- Does the biggest sum fit in my type? Here 1000999999 fits in `int`.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `23 6`.

[[visual:mango-box-dry-run]]

| Step | n | k | padded | boxes |
|---|---|---|---|---|
| read | 23 | 6 | – | – |
| pad | 23 | 6 | 28 | – |
| divide | 23 | 6 | 28 | 4 |

Then `4` is printed. Try the same table for `36 12`: padded is 47, and 47 / 12 is 3. Adding 11 was not enough to reach 48, so no extra box appears.

**What is the time complexity?** O(1). One addition, one division and one print, whatever the size of `n`. The brute force is O(n / k), because it opens one box per step.

**What is the space complexity?** O(1): 4 small `int` boxes.

**Interesting observations.**

- The same trick answers many "how many groups" questions: pages needed for `n` lines, trips needed for `n` people, days needed to read `n` pages.
- The trick works only for positive `k` and non-negative `n`. With negative numbers, whole-number division behaves differently in different languages.
- If `n` could reach 2·10^9, then `n + k − 1` would pass 2147483647, and you would need `long long` in C++ and `long` in Java. Always check the biggest sum, not only the biggest input.

**Common mistakes.**

- `n / k`, which forgets the leftover and prints 3 for `23 6`.
- `n / k + 1`, which adds a box for exact multiples and for 0 mangoes.
- `(n + k) / k`, the same mistake in another form.
- Printing the leftover count instead of the number of boxes.

> **Note:** To test a ceil formula, always try 3 kinds of `n`: an exact multiple, one more than a multiple, and 0. Most wrong formulas fail on at least one of them.

**Related problems.** `bus-count-ceil` uses the same ceil formula for students and seats. `round-to-nearest-hundred` is a close cousin: it adds half of 100 before dividing, so it rounds to the nearest instead of up.

**Interview follow-up.** How would you find the number of mangoes in the last box? The leftover is `n % k`, but when it is 0 and `n` is not 0, the last box is full with `k` mangoes. A neat whole-number way is `n - (boxes - 1) * k` for `n` at least 1. Then ask yourself: what should it be when `n` is 0?

**To round up a division of whole numbers, add `k − 1` first and then divide: it is exact, needs no decimals, and handles the full-box case.**
