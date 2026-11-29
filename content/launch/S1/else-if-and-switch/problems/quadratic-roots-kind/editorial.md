## Problem

**3 whole numbers `a b c`, each from -1000000 to 1000000, with `a` not 0. Print `TWO`, `ONE` or `NONE`: the number of different real roots of `a*x*x + b*x + c = 0`.**

```text
Input:  1 -5 6
Output: TWO
```

We do not need the roots themselves. We only need how many there are, and the discriminant `disc = b*b - 4*a*c` tells us that. Its sign has 3 cases, so the answer is a ladder with 3 rungs. The work is in 2 places: putting the rung for 0 in the right spot, and making `disc` in a type that can hold it.

## Understand The Problem

**Input.** One line with 3 whole numbers `a b c`. The starter has already read them into `long long` variables (`long` in Java).

- Can `a` be 0? **No.** Then the equation would not be quadratic, so the input never has it.
- Can the numbers be negative? **Yes.** Any of `a`, `b` and `c` can be negative.
- How big can `disc` get? `b*b` is at most 1000000000000, and `4*a*c` is at most 4000000000000 either way. So `disc` is from -4000000000000 to 5000000000000. That is far past 2147483647, the top of `int`, but it fits easily in 64 bits.

**Output.** One word in capital letters: `TWO`, `ONE` or `NONE`.

**Process.** Make `disc`. If it is more than 0, there are 2 different real roots. If it is exactly 0, the 2 roots are the same number, so there is 1. If it is less than 0, there is no real root.

> **Note:** We never take a square root. `sqrt` gives a decimal answer that can be a tiny bit off. The sign of a whole number is exact, and it is all we need.

## Coming Up With The Solution

Let us check some of Pankaj Sir's homework equations by hand.

**Example 1:** `1 -5 6` → `TWO`

Why this example? It is the first sample. `disc` is 25 - 24 = 1, which is more than 0. The roots are 2 and 3.

**Example 2:** `1 -4 4` → `ONE`

Why this example? It is the second sample. `disc` is 16 - 16 = 0. The equation is `(x - 2)*(x - 2) = 0`, so both roots are 2, and that is 1 different root. A ladder that uses `>= 0` for `TWO` says `TWO` here.

**Example 3:** `1 0 1` → `NONE`

Why this example? `disc` is 0 - 4 = -4. No real number times itself gives -1, so there is no real root.

**Example 4:** `1 1000000 1` → `TWO`

Why this example? `disc` is 1000000000000 - 4, a huge positive number. In `int`, `b*b` wraps around to a negative number, and the code wrongly says `NONE`.

**Observations.**

- The sign of `disc` has exactly 3 cases: more than 0, equal to 0, less than 0. So 2 conditions and a final `else` cover everything.
- `disc` does not care about the sign of `a`. `-1 0 1` and `1 0 -1` both have `disc` = 4.
- `disc` is 0 only on a knife edge. Random numbers almost never hit it, so we must test it on purpose.

### Brute force

Find the 2 roots with the formula you know from school, and look at them:

```text
READ a, b, c
s  ← square root of (b*b - 4*a*c)      (a complex number when it is negative)
r1 ← (-b + s) / (2*a)
r2 ← (-b - s) / (2*a)
IF r1 or r2 has an imaginary part: PRINT "NONE"
ELSE IF r1 == r2:                  PRINT "ONE"
ELSE:                              PRINT "TWO"
```

This is the most literal way: it really finds the roots. In Python, `cmath.sqrt` takes the square root of a negative number too. But it uses decimals, so it needs care, and it does much more work than the question needs. In C and Java there is no built-in complex square root at all.

### Optimal

```text
READ a, b, c                  (64-bit)
disc ← b*b - 4*a*c
IF disc > 0:       ans ← "TWO"
ELSE IF disc == 0: ans ← "ONE"
ELSE:              ans ← "NONE"
PRINT ans
```

The second rung may assume `disc > 0` was false. So `disc == 0` is the only way it fires, and the `else` gets everything that is left: `disc < 0`.

**A wrong turn: `>= 0` for `TWO`.** "Real roots exist when `disc >= 0`" is a true fact from maths. But if the first rung is `disc >= 0`, it also catches `disc == 0`, and the `ONE` rung below it is never reached. The sample `1 -4 4` prints `TWO`.

**Another wrong turn: only 2 cases.** Some code writes `if (disc > 0) TWO else NONE` and forgets the middle case. Then `1 -4 4` prints `NONE`. A sign has 3 cases, and the ladder needs all 3.

**A third wrong turn: `long` on the left only.** In Java, `long disc = b * b - 4 * a * c;` with `int` variables looks safe. It is not. Java makes `b * b` in `int` first, it wraps, and only the broken result is copied into `long`. For `1 1000000 1` the code prints `NONE`.

> **Note:** The type of a calculation comes from its parts, not from the variable you store it in. Make the inputs `long long` (or `long`) first, and every product made from them is 64-bit.

## Writing The Solution

Check these before you submit:

- Are `a`, `b` and `c` `long long` in C and C++, and `long` in Java?
- Is `disc` exactly `b*b - 4*a*c`, with the `4`?
- Is the first rung `disc > 0`, with `>` and not `>=`?
- Is there a rung for `disc == 0` that prints `ONE`?
- Does the final `else` print `NONE`?
- Is there no `sqrt` and no decimal number anywhere?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `1 -5 6`.

[[visual:roots-dry-run]]

| Step | a | b | c | disc | ans |
|---|---|---|---|---|---|
| read | 1 | -5 | 6 | – | – |
| disc | 1 | -5 | 6 | 1 | – |
| rung | 1 | -5 | 6 | 1 | TWO |

Then `TWO` is printed. The first rung `disc > 0` was already true, so the ladder stopped there and the other 2 rungs were never asked.

**What is the time complexity?** O(1): 3 multiplications, 1 subtraction and at most 2 comparisons. The brute force is O(1) too, but each step works with complex decimals.

**What is the space complexity?** O(1): 3 numbers, `disc` and the answer.

**Interesting observations.**

- `disc` is 0 exactly when `a*x*x + b*x + c` is `a` times a perfect square, like `2*(x + 1)*(x + 1)` for `2 4 2`.
- When `a` and `c` have different signs, `-4*a*c` is positive, so `disc` is more than 0 and the answer is always `TWO`.
- JavaScript stores every number as a decimal, but whole numbers stay exact up to 9007199254740991. Our `disc` is far below that, so plain `Number` is enough.

**Common mistakes.**

- `>= 0` in the first rung, so `ONE` is never printed.
- No rung for `disc == 0`.
- `int` for `disc` or for `a`, `b` and `c`.
- Using `sqrt` and comparing decimals.
- Writing `b*b - 4*a + c`, a slip that changes the answer.

> **Note:** For a ladder on a sign, always test the 3 cases: one positive, one negative, and the exact 0. The 0 case is the one random tests miss.

**Related problems.** `triangle-type` is another ladder where one rung is a narrow case of the next one, and the narrow one must come first. `movie-ticket-price` is a ladder over age bands, where the rung order and the edges also decide the answer.

**Interview follow-up.** How would you print the roots when `disc` is a perfect square? Find `s` with `s*s == disc` using whole numbers, then check whether `-b + s` and `-b - s` divide evenly by `2*a`. You stay in whole numbers the whole time, so nothing is ever a tiny bit off.

**Count roots with the sign of `b*b - 4*a*c` in 64 bits, and give the exact 0 its own rung between `> 0` and the final `else`.**
