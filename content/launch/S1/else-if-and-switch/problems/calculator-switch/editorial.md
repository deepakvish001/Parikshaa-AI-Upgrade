## Problem

**A line `a op b`, where `a` and `b` are whole numbers from -10^9 to 10^9 and `op` is one of `+ - * / %`. Print the result. Division and remainder work like C: the quotient is cut toward zero. If `b` is 0 for `/` or `%`, print `ERROR`.**

```text
Input:  -7 / 2
Output: -3
```

This is a calculator with 5 buttons. One value, `op`, is compared against 5 exact options, which is exactly the job of a `switch`. The problem also has 3 small traps: the product can pass the 32-bit range, division by zero must be caught before it happens, and Python divides negative numbers in a different way from C, C++, Java and JavaScript.

## Understand The Problem

**Input.** One line with `a`, then `op`, then `b`, with a single space between them. The starter has already read `a` and `b` into 64-bit variables and `op` into a `char` (a 1-letter string in Python and JavaScript).

- Can `b` be negative? **Yes.** `5 - -3` is a valid line, and its answer is 8.
- Can `b` be 0 for `+`, `-` or `*`? **Yes**, and that is fine: `5 * 0` is 0. Only `/` and `%` need the zero check.
- What is `-7 / 2`? In C, C++, Java and JavaScript, `-3`. The exact answer is -3.5, and the language cuts off the part after the point, toward zero.
- What is `-7 % 2`? `-1`. The remainder is `a - b * (a / b)`, which is -7 - 2 × (-3) = -1. It always has the same sign as `a`.

**Output.** One line: the result as a whole number, or the word `ERROR` in capital letters.

> **Note:** 10^9 × 10^9 = 10^18. That is far past 2^31 - 1, the top of a 32-bit `int`, but it fits in a 64-bit integer, whose top is about 9.2 × 10^18. The sum and the difference stay within ±2 × 10^9, which still fits in `int`, but the product does not.

## Coming Up With The Solution

**Example 1:** `-7 / 2` → `-3`

Why this example? It is the first sample. The exact quotient is -3.5, and C-style division cuts it toward zero, to -3. Python's `-7 // 2` gives -4, because Python rounds down, toward minus infinity.

**Example 2:** `25 % 0` → `ERROR`

Why this example? It is the second sample. A remainder by 0 has no meaning. In C and C++ the program does not just print a wrong number: it crashes with a signal called SIGFPE. In Java it stops with an `ArithmeticException`. So the zero check must come **before** the division.

**Example 3:** `12 + 30` → `42`

Why this example? It looks too easy, but it catches a missing `break`. If `case '+'` has no `break`, the program falls into `case '-'` and the result becomes 12 - 30 = -18.

**Example 4:** `1000000000 * 1000000000` → `1000000000000000000`

Why this example? It is the largest product. With 32-bit `int` the multiplication overflows and prints garbage. With `long long` or `long` it is exact.

**Observations.**

- Each operator is one exact value of `op`, so a `switch (op)` with 5 `case` labels fits perfectly.
- Every `case` must end with `break`, or the next case runs too.
- Only `/` and `%` can fail, and only when `b == 0`.
- C-style quotient: divide the sizes, `|a| / |b|`, then make it negative if exactly one of `a` and `b` is negative. C-style remainder: `a - b * quotient`.

### Brute force

Do the maths the slow, exact way. Python's `Fraction` keeps `a / b` as an exact fraction, and `math.trunc` cuts it toward zero:

```text
READ a, op, b
IF op is + : PRINT a + b
IF op is - : PRINT a - b
IF op is * : PRINT a * b
IF op is / or % AND b = 0 : PRINT "ERROR"
q ← trunc(Fraction(a, b))
IF op is / : PRINT q
IF op is % : PRINT a - b * q
```

It is a fine checker because it follows the definition word for word. But it needs a library, and it hides the sign rule that you must understand anyway.

### Optimal

```text
READ a, op, b
IF (op is / OR op is %) AND b = 0:
    PRINT "ERROR"
ELSE:
    SWITCH op:
        CASE '+': res ← a + b; BREAK
        CASE '-': res ← a - b; BREAK
        CASE '*': res ← a * b; BREAK
        CASE '/': res ← a / b; BREAK
        CASE '%': res ← a % b; BREAK
    PRINT res
```

In C, C++, Java and JavaScript (with `BigInt`), `a / b` and `a % b` already follow the C rule. In Python, write the rule yourself: `q = abs(a) // abs(b)`, then `q = -q` if the signs differ, and the remainder is `a - b * q`. Python has no classic `switch`, so the reference uses an `if-elif` chain on `op`, which does the same job.

**A wrong turn: a missing `break`.** It is easy to type `case '+': res = a + b;` and go straight to the next line. Without `break`, the program keeps going into `case '-'` and overwrites `res` with `a - b`. Every addition is then wrong, except when `b` is 0.

**Another wrong turn: dividing first, checking later.** Some code computes `a / b` and only then asks if `b` was 0. By then it is too late: the C++ program has already crashed, and Java has already thrown. The check must guard the division.

**A third wrong turn: trusting Python's `//` and `%`.** `-7 // 2` is -4 and `-7 % 2` is 1 in Python. Both differ from the C answers, -3 and -1. They agree only when `a` and `b` have the same sign.

> **Note:** In C and C++, signed integer overflow is undefined, so `int` code can print anything for a big product. In Java, `int` overflow wraps around silently. Neither gives the right answer, so pick 64 bits from the start.

## Writing The Solution

Check these before you submit:

- Are `a`, `b` and the result 64-bit (`long long` or `long`)?
- Does every `case` end with `break`?
- Is the zero check done before any `/` or `%`?
- Is the check only for `/` and `%`, so `5 * 0` still prints 0?
- In Python, do you cut the quotient toward zero, and build the remainder from it?
- Do you print `ERROR` in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `-7 / 2`.

[[visual:calc-dry-run]]

| Step | a | op | b | ans |
|---|---|---|---|---|
| read | -7 | / | 2 | – |
| zero | -7 | / | 2 | – |
| switch | -7 | / | 2 | -3 |
| print | -7 | / | 2 | -3 |

The zero check is false, because `b` is 2. The switch jumps to the `/` case. The sizes give 7 / 2 = 3, and since exactly one sign is negative, the quotient is -3.

**What is the time complexity?** O(1): one check and one jump, whatever the numbers. The brute force is O(1) too, but builds a fraction.

**What is the space complexity?** O(1): 3 inputs and 1 result.

**Interesting observations.**

- Quotient and remainder always fit together: `(a / b) * b + (a % b) == a`, in every language. Only the choice of quotient differs.
- `-1000000000 / -1` is 1000000000 and fits. The one division that overflows a 64-bit integer is the smallest 64-bit value divided by -1, which our bounds keep away.
- A `switch` on a `char` compiles to a fast jump, but its real gift is clarity: each operator sits on its own line.

**Common mistakes.**

- Forgetting `break`, so one case falls into the next.
- Doing the division before checking for 0.
- Checking `b == 0` for every operator, so `5 * 0` wrongly prints `ERROR`.
- Using 32-bit `int` for the product.
- Using Python's `//` and `%` for negative numbers.

> **Note:** Test every operator at least once, every sign mix for `/` and `%` (`7 / -2`, `-7 / 2`, `-7 / -2`), a zero `b` for all 5 operators, and the largest product.

**Related problems.** `income-tax-slab` uses an else-if ladder and also needs 64-bit amounts. `max-of-three-ternary` picks a value with the ternary operator instead of a `switch`.

**Interview follow-up.** How would you add a power button, `^`, where `a ^ b` means `a` multiplied by itself `b` times? Add one more `case`, but think first: for `b` up to 10^9 the result is enormous, so you would need a limit on `b`, or the answer modulo some number. That needs loops, which come next.

**Use `switch` when one value picks among exact options, end every `case` with `break`, guard `/` and `%` against 0 before you divide, and keep the result in 64 bits.**
