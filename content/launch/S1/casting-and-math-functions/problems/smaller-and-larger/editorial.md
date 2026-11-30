## Problem

**You get 2 whole numbers `a` and `b` (each from −10^9 to 10^9). Print the smaller one and then the larger one on one line, using `min` and `max`.**

```text
Input:  3400 -1500
Output: -1500 3400
```

We have not learned `if` yet, so we cannot write "if `a` is smaller, print it first". We do not need to. The math functions `min` and `max` make that choice for us, in one call each.

## Understand The Problem

**Input.** One line with 2 whole numbers. The starter has already read them into `int` variables `a` and `b`.

- Can a number be negative? **Yes.** A loss is written with a minus sign, like −1500.
- Can both be negative? **Yes.** Then the smaller one is the one further below zero: −7 is smaller than −3.
- Can they be equal? **Yes.** Then we print the same number twice.
- Do they fit in `int`? **Yes.** 10^9 is below the `int` limit of about 2.1 × 10^9. But `a − b` can reach 2 × 10^9, very close to that limit, so it is wise not to do maths with them at all.

**Output.** One line: the smaller number, 1 space, the larger number.

**Process.** It is like lining up 2 days on a number line. The day further to the left goes first. That is the worse day for the shop.

> **Note:** "Smaller" means further left on the number line, not "closer to zero". −2500 is smaller than 1200, and −7 is smaller than −3. `min` and `max` follow this rule for negative numbers too.

## Coming Up With The Solution

Let us order some pairs by hand.

**Example 1:** `-2500 1200` → `-2500 1200`

Why this example? It is the first sample. The input is already in order: the loss comes first. A program that just prints `a b` passes this test, so this one sample cannot catch it.

**Example 2:** `3400 -1500` → `-1500 3400`

Why this example? It is the second sample. Now the larger number comes first in the input, so the order must flip. Printing in input order fails here.

**Example 3:** `-3 -7` → `-7 -3`

Why this example? Both are losses. Some people think "3 is smaller than 7, so −3 goes first". On the number line −7 is further left, so it is smaller. `min(−3, −7)` is −7.

**Example 4:** `1000000000 -1000000000` → `-1000000000 1000000000`

Why this example? The 2 extreme values. Here `a − b` is 2 × 10^9, only just below the `int` limit. If the bounds were a little wider, any formula that subtracts them in `int` would break. `min` and `max` only compare, so they are safe for any `int`.

**Observations.**

- `min(a, b)` and `max(a, b)` together always give both numbers back, just in order.
- They never add, subtract or divide, so they cannot overflow and they cannot cut a value.
- When `a` equals `b`, both calls return the same value. That is correct: print it twice.

### Brute force

Put the 2 numbers in a list and sort it, then print the list:

```text
pair ← [a, b]
SORT pair
PRINT pair[0], pair[1]
```

Sorting is a bigger tool than we need for 2 values, and lists come later. But it is clearly correct, so it is a good checker.

### Optimal

```text
READ a, b
low  ← min(a, b)
high ← max(a, b)
PRINT low, " ", high
```

In C++ `min` and `max` need `#include <algorithm>`. In Java they are `Math.min` and `Math.max`, and in JavaScript `Math.min` and `Math.max`. C has no `min` for `int`, so the C tab uses `a < b ? a : b`, a short form of `if` that you will meet soon.

**A wrong turn.** Printing `a` and `b` in the order they came. It passes the first sample, because that sample is already in order. The second sample prints `3400 -1500`, with the better day first. The problem asked for an order, and the input does not promise one.

**Another wrong turn.** A "clever" formula with no `min` or `max`. Find the middle, `mid = (a + b) / 2`, and half the gap, `half = abs(a − b) / 2`. Then the smaller is `mid − half` and the larger is `mid + half`. On paper it is right. But each `/ 2` in `int` cuts. For `2 -1`, `mid` is 1 / 2 = 0 and `half` is 3 / 2 = 1, so it prints `-1 1` instead of `-1 2`. Every pair with an odd sum loses a half. And with wider bounds, `a + b` itself could overflow. The idea is right in maths, but the `int` box breaks it.

**A small wrong turn.** `max` first, then `min`. The numbers are right, but the order is wrong. The judge compares text, so `3400 -1500` is not `-1500 3400`.

> **Note:** A formula that is right in maths can still be wrong in code when a middle step is cut or does not fit the type. Prefer tools that only compare, like `min` and `max`, over tricks that add, subtract or divide.

## Writing The Solution

Check these before you submit:

- Do I print `min` first and `max` second?
- Is there exactly 1 space between them?
- Do I avoid adding or subtracting `a` and `b`?
- Did I test a pair in the wrong order, like `3400 -1500`?
- Did I test 2 negatives, like `-3 -7`, and equal values, like `5 5`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `-2500 1200`.

[[visual:min-max-dry-run]]

| Step | a | b | low | high |
|---|---|---|---|---|
| read | -2500 | 1200 | – | – |
| small | -2500 | 1200 | -2500 | – |
| large | -2500 | 1200 | -2500 | 1200 |

Then `-2500 1200` is printed. On the second sample, `3400 -1500`, the same steps give `low` = −1500 and `high` = 3400, so the order flips by itself.

**What is the time complexity?** O(1). Two comparisons and one print. The brute force sorts 2 values, which is also O(1).

**What is the space complexity?** O(1): 4 small `int` boxes.

**Interesting observations.**

- `max(a, b) − min(a, b)` is the gap between the 2 numbers, the same as `abs(a − b)`. For the extreme values it is 2 × 10^9, right at the edge of `int`, so we only print `min` and `max`.
- With loops, the same 2 functions find the smallest and largest of many values: keep a running `min` and a running `max`.
- The smaller and the larger are found in 2 separate calls, and neither changes `a` or `b`.

**Common mistakes.**

- Printing in input order, which fails when the larger comes first.
- Printing `max` before `min`.
- Thinking −3 is smaller than −7.
- Using the middle-and-half trick in `int`, which cuts a half when the sum is odd.

> **Note:** When a sample is already in order, it cannot catch an "input order" bug. Write your own test with the order flipped.

**Related problems.** `height-difference-abs` uses `abs`, the cousin of `min` and `max`. `temperature-change-abs` measures a change between 2 readings that can be below zero.

**Interview follow-up.** What if you had 3 numbers and had to print them from smallest to largest, still without `if`? The smallest is `min(a, min(b, c))` and the largest is `max(a, max(b, c))`. The middle one is the hard part: it is `a + b + c − smallest − largest`, so you would need `long long` / `long` for the sum when the values are near 10^9.

**Let `min` and `max` choose the order: they only compare, so they never overflow.**
