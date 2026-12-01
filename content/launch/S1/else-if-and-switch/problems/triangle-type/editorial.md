## Problem

**3 side lengths `a b c`, each from 1 to 2000000000. Print `INVALID` if they cannot make a triangle. Otherwise print `EQUILATERAL`, `ISOSCELES` or `SCALENE`.**

```text
Input:  7 7 10
Output: ISOSCELES
```

This problem has 4 answers, and exactly 1 of them is right for each input. That is the shape of an else-if ladder: the program asks the rungs from the top and stops at the first true one. The hard part is not any single check. The hard part is the **order** of the rungs, because some answers hide inside others.

## Understand The Problem

**Input.** One line with 3 whole numbers `a b c`. The starter has already read them into `long long` variables (`long` in Java).

- Can a side be 0? **No.** Every side is at least 1.
- Is a side always an `int`? **Yes**, 2000000000 fits in `int`. But a **sum** of 2 sides can be 4000000000, and that does not fit. So the sums need 64 bits.
- Can the sides lie flat? **Yes.** `1 2 3` has 1 + 2 equal to 3. That is a straight line, not a triangle, so it is `INVALID`.
- Are the sides in sorted order? **No.** The longest side can be `a`, `b` or `c`.

**Output.** One word in capital letters: `INVALID`, `EQUILATERAL`, `ISOSCELES` or `SCALENE`.

**Process.** First ask if the triangle exists. Only then ask how many sides are equal.

> **Note:** An equilateral triangle also has 2 equal sides. So "2 sides are equal" is true for both `EQUILATERAL` and `ISOSCELES`. When one rule is inside another, the narrow rule must come first in the ladder.

## Coming Up With The Solution

Let us name some triangles by hand, the way Agastya's quiz app should.

**Example 1:** `7 7 10` → `ISOSCELES`

Why this example? It is the first sample. 7 + 7 = 14 is more than 10, so the sides make a triangle. 2 sides are equal and the third is not.

**Example 2:** `2 2 5` → `INVALID`

Why this example? It is the second sample. 2 + 2 = 4 is less than 5, so the 2 short sides cannot meet. It also has 2 equal sides, so a ladder that asks about equal sides first says `ISOSCELES` here.

**Example 3:** `5 5 5` → `EQUILATERAL`

Why this example? All 3 sides are equal, so `a == b || b == c || a == c` is true too. If the `ISOSCELES` rung comes first, it steals this answer.

**Example 4:** `4 7 7` → `ISOSCELES`

Why this example? The equal pair is `b` and `c`, not `a` and `b`. Code that checks only `a == b` says `SCALENE`.

**Observations.**

- The triangle rule has 3 parts joined by `&&`: `a + b > c`, `a + c > b` and `b + c > a`. Each part protects against 1 side being too long.
- The rule uses `>`, not `>=`. When 2 sides add up exactly to the third, the answer is `INVALID`.
- "All 3 equal" is `a == b && b == c`. "At least 2 equal" is `a == b || b == c || a == c`.
- If none of the 3 pairs is equal, all 3 sides are different, so the final `else` is `SCALENE`.

### Brute force

Sort the 3 sides first. Then only the 2 short sides need to beat the longest one. After that, count how many different lengths there are:

```text
READ a, b, c
sort them so that s1 <= s2 <= s3
IF s1 + s2 <= s3: PRINT "INVALID"
ELSE:
    k ← number of different values among s1, s2, s3
    IF k == 1: PRINT "EQUILATERAL"
    ELSE IF k == 2: PRINT "ISOSCELES"
    ELSE: PRINT "SCALENE"
```

This is correct, and in Python it is short, with `sorted` and `set`. But we have not met sorting or sets yet, and in C you would have to write the sort yourself. The direct ladder needs only comparisons.

### Optimal

```text
READ a, b, c                      (64-bit)
valid ← a + b > c AND a + c > b AND b + c > a
IF NOT valid:                     ans ← "INVALID"
ELSE IF a == b AND b == c:        ans ← "EQUILATERAL"
ELSE IF a == b OR b == c OR a == c: ans ← "ISOSCELES"
ELSE:                             ans ← "SCALENE"
PRINT ans
```

Each rung may assume that every rung above it was false. When we reach the `ISOSCELES` rung, we already know the sides make a triangle and are not all equal. So "at least 2 equal" here really means "exactly 2 equal".

**A wrong turn: `ISOSCELES` before `EQUILATERAL`.** It feels natural to go from "some equal" to "all equal". But `5 5 5` then stops at the `ISOSCELES` rung, and the `EQUILATERAL` rung is never reached.

**Another wrong turn: validity last.** Some code names the shape first and checks the triangle rule at the end. Then `1 1 5` prints `ISOSCELES`, but sides 1 and 1 can never reach across 5.

**A third wrong turn: `int` sides.** Each side fits in `int`, so `int` looks fine. But `1500000000 + 1500000000` is 3000000000, which is more than 2147483647. In Java the sum wraps to a negative number, the test `a + b > c` fails, and a real triangle prints `INVALID`.

> **Note:** A value can fit in `int` while a sum of 2 values does not. Look at the biggest number your code **makes**, not only the biggest number it reads.

## Writing The Solution

Check these before you submit:

- Are the sides `long long` in C and C++, and `long` in Java?
- Does the validity rung come first, before any check of equal sides?
- Does `valid` use `>` in all 3 parts, so that a flat triangle is `INVALID`?
- Does `EQUILATERAL` come before `ISOSCELES`?
- Does the `ISOSCELES` rung check all 3 pairs: `a == b`, `b == c` and `a == c`?
- Do you print the 4 words exactly, in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `7 7 10`.

[[visual:triangle-dry-run]]

| Step | a | b | c | valid | ans |
|---|---|---|---|---|---|
| read | 7 | 7 | 10 | – | – |
| valid | 7 | 7 | 10 | true | – |
| rung | 7 | 7 | 10 | true | ISOSCELES |

Then `ISOSCELES` is printed. The `INVALID` rung was false because `valid` is true. The `EQUILATERAL` rung was false because 7 is not 10. The third rung was the first true one, so the ladder stopped there, and `SCALENE` was never asked.

**What is the time complexity?** O(1): at most 3 additions and 6 comparisons, whatever the sides are. The brute force is O(1) too, because it always sorts exactly 3 numbers.

**What is the space complexity?** O(1): 3 numbers, 1 `bool` and the answer.

**Interesting observations.**

- An equilateral triangle is always valid: `a + a > a` holds for every `a` from 1 up. So the order of the first 2 rungs only matters for isosceles shapes like `2 2 5`.
- `INVALID` inputs can have equal sides too. That is why "how many sides are equal" must wait until we know the triangle exists.
- Sorting turns 3 checks into 1. Our ladder skips the sort and pays with 3 short checks instead.

**Common mistakes.**

- Asking `ISOSCELES` before `EQUILATERAL`.
- Checking the triangle rule after naming the shape, or not at all.
- `>=` in the triangle rule, so `1 2 3` becomes a triangle.
- Checking only `a == b` for 2 equal sides.
- `int` sides, so a sum like `2000000000 + 2000000000` overflows.

> **Note:** For every ladder, test one input that lands on each rung, and one input that sits exactly on the edge between 2 rungs. Here that means `1 2 3` (flat), `5 5 5`, `4 7 7`, `3 4 5` and `2 2 5`.

**Related problems.** `max-of-three-ternary` also compares 3 numbers in every pair, using the ternary operator. `quadratic-roots-kind` is another ladder with 3 answers where the edge case, a discriminant of 0, needs its own rung.

**Interview follow-up.** How would you also say if the triangle has a right angle? Sort the sides, then check `s1 * s1 + s2 * s2 == s3 * s3`. With sides up to 2000000000 the squares reach 4000000000000000000, which still fits in a 64-bit `long long`, but only just.

**Put the rule that rejects the input first, then the narrowest shape, then the wider ones, and let the final `else` catch what is left.**
