## Problem

**Two tea lots cost `a / b` and `c / d` rupees per gram (all 4 numbers from 1 to 10^9). Print `FIRST` if the first price is larger, `SECOND` if the second is larger, and `EQUAL` if they are exactly the same.**

```text
Input:  3 4 5 8
Output: FIRST
```

Comparing two fractions sounds easy: divide, then compare. But the numbers go up to 10^9, and a `double` keeps only about 16 digits. Two different prices can look exactly the same after a division. We will compare them with whole numbers only, by cross-multiplying. Then we pick one of 3 words with an `if` inside an `else`.

## Understand The Problem

**Input.** One line with 4 whole numbers `a b c d`. The starter has already read them into 64-bit variables: `long long` in C and C++, `long` in Java, BigInt in JavaScript.

- Can a price be more than 1 rupee per gram? **Yes.** `a` can be bigger than `b`, for example `9 2`.
- Can `b` or `d` be 0? **No.** Both are at least 1, so every fraction makes sense.
- How big can `a × d` be? Up to 10^9 × 10^9 = 10^18. That is far above the `int` limit of about 2.1 × 10^9. It fits in a 64-bit `long long`, whose limit is about 9.2 × 10^18.

**Output.** Exactly one word: `FIRST`, `SECOND` or `EQUAL`, in capital letters.

**Process.** Decide which fraction is larger. There are 3 possible results, not 2.

> **Note:** `2 6 3 9` must print `EQUAL`. The fractions are written differently, 2/6 and 3/9, but both are one third. We compare the values, not the 4 numbers.

## Coming Up With The Solution

Here is the key idea. When `b` and `d` are positive, `a / b > c / d` means the same as `a × d > c × b`. Multiply both sides by `b × d`. That number is positive, so the direction of `>` does not change. Now there is no division at all, only whole numbers.

**Example 1:** `3 4 5 8` → `FIRST`

Why this example? It is the first sample. 3/4 is 0.75 and 5/8 is 0.625. Cross-multiplying: 3 × 8 = 24 and 5 × 4 = 20. 24 > 20, so the first price is larger.

**Example 2:** `2 6 3 9` → `EQUAL`

Why this example? It is the second sample. 2 × 9 = 18 and 3 × 6 = 18. Equal products mean equal fractions, even though no number matches another.

**Example 3:** `2 3 3 4` → `SECOND`

Why this example? It reaches the third word. 2 × 4 = 8 and 3 × 3 = 9. 8 < 9, so 2/3 is smaller than 3/4.

**Example 4:** `999999999 1000000000 999999998 999999999` → `FIRST`

Why this example? It breaks the `double` idea. Both fractions are just below 1, and they differ by about 10^-18. As `double` values they become exactly the same number, so a `double` program prints `EQUAL`. Cross-multiplying gives 2 products that differ by exactly 1, and that 1 is enough to decide.

**Observations.**

- There are 3 outcomes, but one `if` gives only 2 paths. So the first `if` takes out `FIRST`. Its `else` holds a second `if` that splits `SECOND` from `EQUAL`.
- Once `left > right` is false, only 2 cases are left: `right > left`, or equal. The inner `if` does not need to check `left > right` again.
- The products need 64 bits. `a`, `b`, `c` and `d` fit in `int`, but `a × d` does not.

### Brute force

Python can hold an exact fraction with the `fractions` module. Build both and compare them:

```text
x ← Fraction(a, b)
y ← Fraction(c, d)
IF x > y: PRINT "FIRST"
ELSE:
    IF y > x: PRINT "SECOND"
    ELSE: PRINT "EQUAL"
```

It is exact, so it is a good checker. But it first reduces each fraction with a greatest common divisor, which is more work than 2 multiplications. Also, C, C++ and Java have no built-in fraction type.

### Optimal

```text
READ a, b, c, d          (64-bit)
left  ← a × d
right ← c × b
IF left > right:
    PRINT "FIRST"
ELSE:
    IF right > left:
        PRINT "SECOND"
    ELSE:
        PRINT "EQUAL"
```

**A wrong turn: divide and compare doubles.** `(double) a / b` against `(double) c / d` looks like the honest way. For small numbers it works, and both samples pass. That is why it feels safe. On Example 4 it fails: a `double` cannot see a gap of 10^-18, so it prints `EQUAL` instead of `FIRST`.

**Another wrong turn: products in `int`.** In Java, `int left = a * d` with `int` inputs gives no error. It silently wraps around. For `1000000000 1 2 3`, the true `left` is 3 × 10^9. `int` turns it into a negative number, so the program says `SECOND`.

**A third wrong turn: swapped words.** Writing `SECOND` in the first block and `FIRST` in the inner one. The sample `3 4 5 8` catches it at once. This is why we always run the samples before we submit.

> **Note:** Cross-multiplying keeps the direction of `>` only because `b` and `d` are positive. If a bottom number could be negative, multiplying by it would flip the comparison, and the trick would need more care.

## Writing The Solution

Check these before you submit:

- Are the products 64-bit (`long long`, `long`, or BigInt in JavaScript)?
- Is it `a × d` against `c × b`, each top number with the other bottom number?
- Does the outer `if` print `FIRST`, and the inner `if` print `SECOND`?
- Is there a last `else` for `EQUAL`, and does every block have braces?
- Are the words in capital letters, exactly as asked?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `3 4 5 8`.

[[visual:fractions-dry-run]]

| Step | a | b | c | d | left | right |
|---|---|---|---|---|---|---|
| read | 3 | 4 | 5 | 8 | – | – |
| left | 3 | 4 | 5 | 8 | 24 | – |
| right | 3 | 4 | 5 | 8 | 24 | 20 |

`left > right` is true, so `FIRST` is printed. The whole `else` block, with the inner `if` inside it, is skipped.

**What is the time complexity?** O(1): 2 multiplications and at most 2 comparisons. The brute force with `Fraction` is also fast here, but it does extra work to reduce each fraction first.

**What is the space complexity?** O(1): 6 number boxes.

**Interesting observations.**

- The same trick checks "is `a / b` at least 75 percent?" without any division: test `a * 100 >= 75 * b`.
- Equal fractions do not need equal numbers. `5 10 1 2` is `EQUAL`.
- If the inner `if` were `right >= left`, `EQUAL` would never be printed. Each comparison must be exactly right at the tie.

**Common mistakes.**

- Comparing `double` values, which can tie for 2 different fractions.
- Multiplying in `int`, which overflows near 10^9.
- Crossing the wrong pairs, like `a × c` against `b × d`.
- Forgetting the `EQUAL` case and printing `SECOND` for every tie.

> **Note:** When a problem has 3 possible answers, test all 3. Here the samples give `FIRST` and `EQUAL`. Try `2 3 3 4` yourself to see `SECOND`.

**Related problems.** `clock-12-hour` also splits one value into cases with an `if` inside another block. `parking-fee-hours` uses an `if` with a rounded-up formula in its `else`.

**Interview follow-up.** What if the numbers could be up to 10^18? Then `a × d` could reach 10^36, which does not fit even in 64 bits. You could use a 128-bit type (`__int128` in C++), Python's big integers, or `BigInteger` in Java. Another way is to compare the whole parts `a / b` and `c / d` first, and then compare the leftover parts.

**To compare fractions exactly, cross-multiply in 64 bits: `a × d` against `c × b`, with no division at all.**
