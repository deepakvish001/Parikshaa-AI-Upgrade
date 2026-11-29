## Problem

**Two whole numbers `a` and `b` (each from -10^9 to 10^9). Print `POSITIVE`, `NEGATIVE` or `ZERO` for the sign of `a × b`.**

```text
Input:  -12 -7
Output: POSITIVE
```

The question is small, but it hides 2 traps. The first trap is the size: `a × b` can be 10^18, far too big for `int`. If an `int` overflows, it does not stop with an error. It wraps around, and the sign can come out wrong. The second trap is the third answer, `ZERO`, which a quick 2-path `if ... else` forgets.

## Understand The Problem

**Input.** One line with 2 whole numbers. The starter has already read them into 64-bit variables: `long long` in C and C++, `long` in Java, BigInt in JavaScript.

- Can a number be negative? **Yes**, down to -10^9.
- Can a number be 0? **Yes.** Then the product is 0, whatever the other number is.
- How big can the product be? -10^9 × -10^9 = 10^18. That is far above the `int` limit of about 2.1 × 10^9, but it fits in 64 bits, whose limit is about 9.2 × 10^18.

**Output.** One word in capital letters: `POSITIVE`, `NEGATIVE` or `ZERO`.

**Process.** Find the sign of the product. There are 3 results, so one `if ... else` is not enough.

> **Note:** Overflow is not always "a big wrong number". In `int`, 65536 × 65536 becomes exactly 0, and 50000 × 50000 becomes a negative number. Both true products are positive. So an overflow can change the sign, which is the very thing this problem asks for.

## Coming Up With The Solution

We know the school sign rules: 2 numbers with the same sign give a positive product, different signs give a negative one, and anything times 0 is 0. A computer can also just multiply and look at the result. Let us try some inputs.

**Example 1:** `-12 -7` → `POSITIVE`

Why this example? It is the first sample. -12 × -7 = 84. Two negatives make a positive.

**Example 2:** `35 -6` → `NEGATIVE`

Why this example? It is the second sample. 35 × -6 = -210. Different signs make a negative.

**Example 3:** `0 7` → `ZERO`

Why this example? It reaches the third word. Code with only 2 paths, "positive or else negative", prints `NEGATIVE` here. 0 is neither positive nor negative.

**Example 4:** `50000 50000` → `POSITIVE`

Why this example? The true product is 2500000000, which is above the `int` limit. In Java `int`, it wraps around to -1794967296, so `int` code prints `NEGATIVE`. With 64 bits we get the true product, and it is positive.

**Observations.**

- The outer `if (p > 0)` takes out `POSITIVE`. In its `else`, only negative and 0 are left, so a second `if (p < 0)` splits them.
- If either number is 0, the product is 0. So `ZERO` appears exactly when `a` or `b` is 0.
- A 64-bit product of 2 numbers up to 10^9 in size never overflows, so its sign is always the true sign.

### Brute force

We can also decide without multiplying, from the signs alone:

```text
IF a = 0: PRINT "ZERO"
ELSE:
    IF b = 0: PRINT "ZERO"
    ELSE:
        IF a > 0:
            IF b > 0: PRINT "POSITIVE"
            ELSE:     PRINT "NEGATIVE"
        ELSE:
            IF b > 0: PRINT "NEGATIVE"
            ELSE:     PRINT "POSITIVE"
```

It needs no 64-bit numbers at all, which is nice. But it has 6 paths and 5 conditions to get right, against 3 paths and 2 conditions for the optimal code. More paths means more places to slip.

### Optimal

```text
READ a, b                (64-bit)
p ← a × b
IF p > 0:
    PRINT "POSITIVE"
ELSE:
    IF p < 0:
        PRINT "NEGATIVE"
    ELSE:
        PRINT "ZERO"
```

**A wrong turn: the product in `int`.** `int p = a * b` in Java compiles and gives no error. For small samples it is correct, so both samples pass. But for `65536 65536` it prints `ZERO`, and for `50000 50000` it prints `NEGATIVE`. The right answer for both is `POSITIVE`.

**Another wrong turn: only 2 paths.** `if (p > 0) POSITIVE else NEGATIVE`. It passes both samples too. Then `0 7` comes along, `p` is 0, `p > 0` is false, and the `else` prints `NEGATIVE`.

**A third wrong turn: the sign rules without 0.** Code that checks `a > 0` and `b > 0` but never asks about 0 treats 0 like a negative number. `0 7` gives `NEGATIVE`, and `-3 0` gives `POSITIVE`, because it thinks "2 negatives". Both should be `ZERO`.

> **Note:** In C and C++, an overflowing `int` multiplication is not even guaranteed to wrap. The language calls it undefined, so the program may print anything. That is one more reason to choose `long long` the moment a product can pass 2.1 × 10^9.

## Writing The Solution

Check these before you submit:

- Is `p` a 64-bit variable (`long long`, `long`, or BigInt in JavaScript)?
- Is the outer condition `p > 0`, and the inner one `p < 0`?
- Does the last `else` print `ZERO`?
- Does every block have braces?
- Are the words exactly `POSITIVE`, `NEGATIVE` and `ZERO`, in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `-12 -7`.

[[visual:sign-dry-run]]

| Step | a | b | p |
|---|---|---|---|
| read | -12 | -7 | – |
| product | -12 | -7 | 84 |

`p > 0` is true, so `POSITIVE` is printed, and the whole `else` block is skipped. For the second sample, `p` is -210. `p > 0` is false, we enter the `else`, `p < 0` is true, and `NEGATIVE` is printed.

**What is the time complexity?** O(1): one multiplication and at most 2 comparisons. The brute force is also O(1), with up to 4 comparisons.

**What is the space complexity?** O(1): 3 number boxes.

**Interesting observations.**

- The brute force shows that we never truly need the product, only the signs. That idea matters when numbers are too big to multiply at all.
- `ZERO` needs only one of the 2 numbers to be 0. `0 0` is also `ZERO`.
- The same 3-way shape, `> 0`, then `< 0`, then the rest, works for any "sign of" question: a profit, a temperature change, a bank balance.

**Common mistakes.**

- Using `int` for the product, so big products wrap and the sign flips.
- Writing only 2 paths and forgetting `ZERO`.
- Treating 0 as negative in the sign rules.
- Printing `Positive` instead of `POSITIVE`.

> **Note:** For any "sign" problem, test 5 kinds of input: both positive, both negative, mixed signs, a 0, and the largest sizes. The samples give only 2 of these, so add the rest yourself.

**Related problems.** `parking-fee-hours` uses an `if ... else` to choose between 2 fee rules. `better-coupon` compares 2 prices and must handle a tie.

**Interview follow-up.** What if the numbers had up to 100 digits, so they cannot even be stored as `long long`? Read them as strings. A number is 0 if the string is `0`, and negative if it starts with `-`. Then the brute-force sign rules give the answer without any multiplication.

**For a sign with 3 outcomes, multiply in 64 bits and use an `if` with a second `if` inside its `else`, and never forget the 0 case.**
