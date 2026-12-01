## Problem

**A sensor reading `x` is any signed 32-bit number (−2147483648 ≤ x ≤ 2147483647). Print its absolute value, using an `if` and no abs function.**

```text
Input:  -2750
Output: 2750
```

The idea is one line: if `x` is negative, change its sign. The lesson hides in the range. The smallest `int` is −2147483648, but the biggest is only 2147483647. So the answer for the smallest reading, 2147483648, is 1 too big for `int`. This problem joins 2 chapters: a decision from this one, and the right type from the overflow chapter.

## Understand The Problem

**Input.** One line with 1 whole number `x`. The starter has already read it into a `long long` (C, C++), a `long` (Java), or a plain number (Python, JavaScript).

- Can `x` be negative? **Yes**, down to −2147483648.
- Can `x` be 0? **Yes.** The absolute value of 0 is 0.
- Can `x` be positive? **Yes.** Then the answer is `x` itself.
- How big is the answer? Up to 2147483648. That is 2^31, which does not fit in `int`, whose limit is 2^31 − 1.

**Output.** One whole number with no sign: the size of the offset.

**Process.** If the reading is negative, drop the minus sign by multiplying by −1. Otherwise leave it alone.

> **Note:** A 32-bit `int` holds one more negative number than positive numbers: −2147483648 has no partner +2147483648. This is why "change the sign" can overflow, even though "keep it as it is" never does.

## Coming Up With The Solution

Let us read the sensor a few times.

**Example 1:** `-2750` → `2750`

Why this example? It is the first sample. A negative reading, so the `if` block runs and the sign is changed.

**Example 2:** `1800` → `1800`

Why this example? It is the second sample. A positive reading, so the test is false, the block is skipped, and the value is printed unchanged.

**Example 3:** `0` → `0`

Why this example? Zero is neither negative nor positive. `0 < 0` is false, so the block is skipped, and 0 is printed. If you wrote `x <= 0`, you would compute `-0`, which is also 0. Both work, but `x < 0` says exactly what we mean.

**Example 4:** `-2147483648` → `2147483648`

Why this example? It is the smallest 32-bit value. Its answer is 2^31, which needs 64 bits. Any program that does the work in `int` fails here, and only here.

**Observations.**

- Only negative readings need a change. So this is a plain `if` with **no `else`**: the value is the default answer, changed only sometimes.
- The change is `x = -x`. For −2750 it gives 2750.
- The result of `-x` must have room for 2147483648. A `long long` / `long` holds up to about 9.2 × 10^18, so it is more than enough.

### Brute force

Treat the reading as text, and remove the minus sign if it is there.

```text
READ x as text
IF x starts with "-":
    x ← x without its first character
PRINT x
```

This never overflows, because it never computes a number. It works on the digits as letters. But it only works because the input is written in a simple way, and it teaches nothing about the value itself.

### Optimal

```text
READ x            (in a 64-bit variable)
IF x < 0:
    x ← -x
PRINT x
```

For `-2750`, the test `-2750 < 0` is true, so `x` becomes 2750. For `1800`, the test is false, the block is skipped, and 1800 is printed. For −2147483648 in a `long long`, `-x` is 2147483648, which fits easily.

**A wrong turn.** Keep `x` in an `int`:

```java
int x = in.nextInt();
if (x < 0) {
    x = -x;
}
```

It passes both samples and almost every test. But for −2147483648, the true answer 2147483648 does not fit in `int`. In Java the value wraps around, and `-x` comes out as −2147483648 again. The program prints a negative number as an "absolute value". In C and C++, negating the smallest `int` is undefined behaviour, and `abs` on that `int` has the same problem. So the fix is the type, not the `if`.

**Another wrong turn.** Forget the decision and print `x` as it is. Every negative reading keeps its minus sign, and the first sample already fails.

**A third wrong turn.** The comparison the wrong way: `if (x > 0) x = -x;`. Now positive readings become negative, and negative ones stay negative. Every non-zero answer is negative.

> **Note:** When a value can be the smallest `int`, never negate it inside an `int`. Read it into `long long` / `long` first, then change the sign there.

## Writing The Solution

Check these before you submit:

- Is `x` a `long long` (C, C++) or a `long` (Java), not an `int`?
- In C, do I read and print with `%lld`?
- Is my test `x < 0`, so only negative readings change?
- Is the change `x = -x`, inside braces?
- Did I test −2147483648, 0 and one positive reading?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `-2750`.

[[visual:absolute-dry-run]]

| Input x | `x < 0` | Block runs? | x after the `if` | Output |
|---|---|---|---|---|
| -2750 | true | yes | 2750 | 2750 |
| 1800 | false | no | 1800 | 1800 |
| 0 | false | no | 0 | 0 |
| -2147483648 | true | yes | 2147483648 | 2147483648 |

The last row only works because `x` is 64-bit. In a Java `int`, the "x after the `if`" column would show −2147483648 again.

**What is the time complexity?** O(1). One comparison, maybe one sign change, and one print. The brute force looks at up to 11 characters, also O(1).

**What is the space complexity?** O(1): one 64-bit box.

**Interesting observations.**

- In Python, `-x` never overflows, because Python numbers grow as needed. In JavaScript, a `Number` is exact up to 2^53 − 1, far past 2147483648. So the type trap lives only in C, C++ and Java here.
- The absolute value is the distance from 0 on the number line. That is why it is never negative.
- The same `if` shape, "change only when needed", is how you will later keep the biggest or smallest value of a list.

**Common mistakes.**

- Doing the sign change in `int`, which fails on −2147483648.
- `printf("%d", x)` for a `long long` in C, which prints the wrong number. Use `%lld`.
- `if (x > 0)` instead of `if (x < 0)`.
- Adding an `else` that changes positive values too.

> **Note:** For every problem with a full 32-bit range, put the smallest value −2147483648 in your own tests. It is the one input where negation breaks.

**Related problems.** `free-delivery-check` also changes a value inside one block and prints after the decision. `divisible-by-k` is another problem where negative numbers need care, this time with the remainder.

**Interview follow-up.** How would you print the distance between 2 readings, `|a − b|`, when both are in this same range? Read both into `long long` / `long`, compute `d = a - b` there (it is at most about 4.3 × 10^9, safe in 64 bits), then apply the same `if (d < 0) d = -d;`. The only change is that the subtraction must also happen in 64 bits.

**Change the sign only when `x < 0`, and do it in a 64-bit variable, because −2147483648 has no positive partner in `int`.**
