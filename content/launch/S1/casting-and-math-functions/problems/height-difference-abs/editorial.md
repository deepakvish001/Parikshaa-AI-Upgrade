## Problem

**Two players have heights `a` and `b` in cm (50 ≤ a, b ≤ 250). Print how many cm apart they are. The answer is never negative.**

```text
Input:  148 163
Output: 15
```

The answer is the **distance** between 2 numbers. A plain subtraction gives the right size, but it can come out negative. The math function `abs` turns any number into its distance from zero, so `abs(a − b)` is always the gap.

## Understand The Problem

**Input.** One line with 2 whole numbers, `a` and `b`. The starter has already read them into `int` variables.

- How big can the gap be? At most 250 − 50 = 200. It fits easily in `int`.
- Can the 2 heights be equal? **Yes.** The answer is then 0.
- Can `b` be bigger than `a`? **Yes.** This is the case that catches beginners: `a − b` is then negative.
- Does the order of the 2 players matter? **No.** The gap from Sumit to Pardeep is the same as from Pardeep to Sumit.

**Output.** One whole number from 0 to 200. No minus sign ever.

**Process.** On a measuring tape, the gap between 148 and 163 is the number of cm you walk from one mark to the other: 15. You do not walk "minus 15 cm". A distance has a size, not a direction.

> **Note:** `abs(x)` is `x` when `x` is 0 or more, and `−x` when `x` is negative. So `abs(7)` is 7 and `abs(−7)` is also 7. In C++ it needs `#include <cstdlib>`, in C `#include <stdlib.h>`, and in Java it is `Math.abs`.

## Coming Up With The Solution

Let us measure some pairs by hand.

**Example 1:** `172 165` → `7`

Why this example? It is the first sample. The first player is taller, so `a − b` = 7 is already right. A program with no `abs` passes this test, which is why the mistake is easy to miss.

**Example 2:** `148 163` → `15`

Why this example? It is the second sample. Now the second player is taller. `a − b` = −15, and the coach's notebook would say "−15 cm". `abs(−15)` = 15 fixes it.

**Example 3:** `160 160` → `0`

Why this example? Equal heights. The difference is 0, and `abs(0)` is 0. There is no special case.

**Example 4:** `50 250` → `200`

Why this example? The smallest and the largest height, so the biggest possible gap. `a − b` is −200 here, the most negative value a beginner's code can print.

**Observations.**

- `a − b` and `b − a` always have the same size and opposite signs. `abs` throws the sign away, so the order of input does not matter.
- `abs` must go around the **difference**, not around each height. Heights are already positive, so `abs(a) − abs(b)` is just `a − b` again.
- The answer is a whole number. `abs` of an `int` is an `int`, so no double comes in.

### Brute force

Count up from 0 until one height plus the count meets the other height:

```text
d ← 0
WHILE a + d ≠ b AND b + d ≠ a:
    d ← d + 1
PRINT d
```

For `148 163` it stops at d = 15, because 148 + 15 = 163. It needs a loop and up to 201 steps, but it never subtracts, so it is a good check on the real answer.

### Optimal

```text
READ a, b
diff ← a − b
gap  ← abs(diff)
PRINT gap
```

**A wrong turn.** Printing `a − b`. It passes the first sample, and it feels done. But the second sample prints `-15`. A height gap of −15 cm means nothing, and the judge marks it wrong.

**Another wrong turn.** `abs(a) − abs(b)`. The idea "use abs somewhere" is right, but it is in the wrong place. `abs(148)` is 148 and `abs(163)` is 163, so the result is still −15. The thing that can be negative is the difference, so `abs` must wrap the difference.

**A sneaky wrong turn.** In Python, `math.sqrt((a - b) * (a - b))`. Squaring removes the sign, and the square root brings back the size, so the value is right. But `sqrt` returns a double, and Python prints `15.0`. The judge wants `15`. This is a long road to the same place as `abs`, with a type problem at the end.

> **Note:** Before you print a difference, ask: "Can the second value be bigger?" If yes and the answer is a distance, wrap the difference in `abs`.

## Writing The Solution

Check these before you submit:

- Do I take `abs` of the **difference**, not of each height?
- Is the output a whole number, like `15`, not `15.0`?
- In C++ or C, did I include the header for `abs`?
- Did I test with the second height bigger, like `148 163`?
- Did I test equal heights, like `160 160`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `172 165`.

[[visual:height-gap-dry-run]]

| Step | a | b | diff | gap |
|---|---|---|---|---|
| read | 172 | 165 | – | – |
| diff | 172 | 165 | 7 | – |
| absolute | 172 | 165 | 7 | 7 |

Then `7` is printed. Now do the second sample on paper: `diff` would be −15, and only the `abs` step turns it into 15. That one step is the whole problem.

**What is the time complexity?** O(1). One subtraction, one `abs` and one print. The brute force is O(gap), at most 201 steps.

**What is the space complexity?** O(1): 4 small `int` boxes.

**Interesting observations.**

- `abs(a − b)` is the same as `max(a, b) − min(a, b)`. Both give the bigger minus the smaller. `smaller-and-larger` shows `min` and `max` on their own.
- In S0 a value like −15 was just a number. In this chapter it is a signal: when a real-world size comes out negative, a math function may be missing.
- For very large values, `a − b` itself can pass the `int` limit before `abs` runs. Here heights are at most 250, so it is safe.

**Common mistakes.**

- Printing `a − b`, which is negative when `b` is bigger.
- `abs(a) − abs(b)`, which is still `a − b` for positive heights.
- `sqrt` of the square, which prints `15.0`.
- Forgetting `#include <cstdlib>` in C++, so `abs` is not found on some compilers.

> **Note:** A sample that passes is not proof. The first sample here passes even without `abs`. Always try the case where the inputs come in the other order.

**Related problems.** `bus-count-ceil` is another one-line formula where the easy version passes one sample and fails the other. `smaller-and-larger` uses `min` and `max`, the cousins of `abs`.

**Interview follow-up.** What if `a` and `b` could each be anywhere from −2 × 10^9 to 2 × 10^9? Then `a − b` can reach 4 × 10^9, which does not fit in `int`, and `abs` would get a wrong value. You would keep both values in `long long` / `long` and take `llabs(a - b)` in C++ (or `Math.abs` on a `long` in Java).

**A gap is a size, never a direction: subtract, then wrap the difference in `abs`.**
