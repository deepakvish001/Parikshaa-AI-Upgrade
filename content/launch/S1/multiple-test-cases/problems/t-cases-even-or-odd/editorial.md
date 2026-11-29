## Problem

**Pemba reads out `T` numbers (1 ≤ T ≤ 10^5). Each number `n` is between −10^18 and 10^18, and it can be negative. For each one, print `EVEN` or `ODD` on its own line.**

```text
Input:  4
        7
        10
        0
        -3
Output: ODD
        EVEN
        EVEN
        ODD
```

The test inside each case is one line of code. But 2 traps sit around it. The first is the sign of `%` on negative numbers. The second is a loop that runs one round too few.

## Understand The Problem

**Input.** Line 1 has `T`. Then come `T` lines, each with 1 number `n`. The starter is empty, so you read `T` and every `n` yourself.

- Can `n` be 0? **Yes.** 0 is even, because 0 = 2 × 0.
- Can `n` be negative? **Yes.** −3 is odd and −8 is even. The sign does not change the answer.
- Does `n` fit in an `int`? **No.** It can be 10^18, so it needs `long long` (C, C++) or `long` (Java). In JavaScript it needs `BigInt`, because 10^18 is more than 2^53.
- How many lines do we print? Exactly `T`, in the order of the input.

**Output.** `T` lines, each with the word `EVEN` or `ODD`, in capital letters.

> **Note:** In C, C++, Java and JavaScript, the result of `%` takes the sign of the left number. So `-3 % 2` is `-1`, not `1`. Python is different: there `-3 % 2` is `1`.

## Coming Up With The Solution

A number is even when it leaves no remainder on division by 2. So test `n % 2 == 0`. If it is true, print `EVEN`, else print `ODD`. This test is safe for negative numbers too: `-8 % 2` is `0` and `-3 % 2` is `-1`, which is not 0.

Wrap the test in the usual skeleton: read `T`, then repeat `T` times.

**Example 1:** `T = 4`, numbers `7 10 0 -3` → `ODD EVEN EVEN ODD`

Why this example? It is the first sample. It has 0, which is even, and −3, a negative odd number. A program that tests `n % 2 == 1` prints `EVEN` for −3, because there `n % 2` is `-1`.

**Example 2:** `T = 3`, numbers `1000000000000000000`, `-999999999999999999`, `-8` → `EVEN ODD EVEN`

Why this example? It is the second sample. The first 2 numbers are at the edge of the bounds and need 64 bits. −8 shows that a negative even number gives remainder 0.

**Example 3:** `T = 1`, number `-1` → `ODD`

Why this example? It is the smallest negative odd number in size. With `T = 1`, a loop that runs `T − 1` times does not run at all and prints nothing.

| n | `n % 2` in C++ | `n % 2` in Python | Answer |
|---|---|---|---|
| 7 | 1 | 1 | ODD |
| 0 | 0 | 0 | EVEN |
| -3 | -1 | 1 | ODD |
| -8 | 0 | 0 | EVEN |

**Observations.**

- The test `n % 2 == 0` gives the same result in every language. The test `n % 2 == 1` does not.
- Only the last digit decides. 1000000000000000000 ends in 0, so it is even.
- Each case is 1 number and 1 word, so the work per case is the same small amount.

### Brute force

Do not turn the text into a number at all. Look at its last character. If it is one of `0 2 4 6 8`, the number is even; otherwise it is odd. A minus sign is always at the front, so it never gets in the way.

```text
READ T
REPEAT T TIMES:
    READ the line s
    last ← the last character of s
    IF last is 0, 2, 4, 6 or 8 THEN PRINT "EVEN"
    ELSE PRINT "ODD"
```

It is correct and it never overflows. But it works on text, not numbers, and it needs care with spaces at the end of a line.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ n              (64-bit)
    IF n % 2 == 0 THEN PRINT "EVEN"
    ELSE PRINT "ODD"
```

**A wrong turn: `if (n % 2 == 1) ODD else EVEN`.** It works for every number in the samples except −3. For −3, `n % 2` is `-1` in C++, so the test fails and the program prints `EVEN`. Every negative odd number goes wrong this way. Turn the test around and ask `n % 2 == 0`, or ask `n % 2 != 0` for odd.

**Another wrong turn: `for (int tc = 1; tc < t; tc++)`.** It mixes 2 loop styles. Starting at 1 needs `<= t`; starting at 0 needs `< t`. With 1 and `< t`, the loop runs `T − 1` times. The last number is never read and the last line is missing.

> **Note:** Pick one loop form and use it everywhere: `for (int tc = 1; tc <= t; tc++)` or `while (t--)` (Java: `while (t-- > 0)`). Then check it with `T = 1`: it must run exactly once.

## Writing The Solution

Check these before you submit:

- Is `n` 64-bit (`long long`, `long`, `BigInt`)?
- Is the test `n % 2 == 0` (or `!= 0`), never `== 1`?
- Does the loop run exactly `T` times? Try it in your head with `T = 1`.
- Are the words in capital letters, `EVEN` and `ODD`, one per line?
- In C++, did you add the 2 fast I/O lines and use `"\n"`? With `T = 10^5`, that matters.
- Do the 2 samples print 4 lines and 3 lines?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:even-odd-dry-run]]

| tc | n | `n % 2` | Printed |
|---|---|---|---|
| 1 | 7 | 1 | ODD |
| 2 | 10 | 0 | EVEN |
| 3 | 0 | 0 | EVEN |
| 4 | -3 | -1 | ODD |

In Python the last row has `n % 2` equal to 1, but the test `== 0` gives the same answer.

**What is the time complexity?** O(T): one read, one `%` and one print per case. The brute force is also O(T), since it looks at one character per case after reading the line.

**What is the space complexity?** O(1) beyond the input itself. Nothing is kept from one case to the next.

**Interesting observations.**

- In C and C++, `n & 1` also tells odd from even, and it gives 1 for every odd number, even a negative one. Bit tricks come in a later chapter; `n % 2 == 0` is clear enough here.
- The input can be about 2 MB in the worst case, so slow reading (Java `Scanner`, C++ without the fast I/O lines) can cost real time.

**Common mistakes.**

- `n % 2 == 1` for odd, which fails on negative numbers.
- A loop that runs `T − 1` or `T + 1` times.
- `int n`, which cannot hold 10^18.
- Printing `Even` or `even` instead of `EVEN`.

> **Note:** Always add one negative odd number to your own tests. It is the case that the most common mistake gets wrong.

**Related problems.** `even-or-odd-token` is the one-case version of this idea from an earlier chapter. `t-cases-rectangle-area` uses the same `T` shape with a product inside. `t-cases-sum-of-list` gives each case a list of numbers.

**Interview follow-up.** How would you print the remainder of `n` on division by 2 as 0 or 1, even for negative `n`, in C++? Use `((n % 2) + 2) % 2`. It turns `-1` into `1` and leaves 0 and 1 as they are. The same trick works for any divisor.

**Test `n % 2 == 0`, never `n % 2 == 1`, keep `n` in 64 bits, and loop exactly `T` times.**
