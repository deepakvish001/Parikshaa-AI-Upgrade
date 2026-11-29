## Problem

**Gowri's map app has `T` fields (1 ≤ T ≤ 10^4). Each field is `l` cells long and `w` cells wide (1 ≤ l, w ≤ 10^9). For each field, print the number of cells, `l × w`, on its own line.**

```text
Input:  3
        4 5
        12 7
        1 1
Output: 20
        84
        1
```

This is the first problem of the chapter, so the work inside one case is tiny: one multiplication. The new part is the shape of the input. You read `T` once, and then you repeat "read, solve, print" exactly `T` times.

## Understand The Problem

**Input.** Line 1 has `T`. After it come `T` lines, one for each field, with 2 numbers `l` and `w`. The starter is empty, so you write every read yourself, `T` included.

- Can `T` be 1? **Yes.** Then there is one field and one line of output.
- Is there one answer per field? **Yes.** `T` fields give exactly `T` output lines, in the same order.
- Can the answer pass 2^31 − 1? **Yes.** With `l = w = 10^9` the area is 10^18. A 32-bit `int` holds only up to about 2.1 × 10^9.
- Does 10^18 fit in 64 bits? **Yes.** A `long long` goes up to about 9.2 × 10^18, so `l * w` is safe there.

**Output.** `T` lines. Line `i` has the area of field `i`.

> **Note:** "Answer each case on its own line" means a `"\n"` after every answer. All answers on one line, with spaces, is a different output, and the judge says Wrong Answer.

## Coming Up With The Solution

The skeleton from the lesson does the whole job:

1. Read `T`.
2. Repeat `T` times: read `l` and `w`, work out `l * w`, print it with a newline.

There is nothing to remember between fields. Each field is a fresh, tiny problem. So every variable for a field (`l`, `w`, `area`) lives inside the loop.

**Example 1:** `T = 3`, fields `4 5`, `12 7`, `1 1` → `20`, `84`, `1`

Why this example? It is the first sample. It shows the shape: 1 line with `T`, then `T` lines of input and `T` lines of output. A program that forgets the loop prints only `20`.

**Example 2:** `T = 2`, fields `100000 30000` and `1000000000 1000000000` → `3000000000` and `1000000000000000000`

Why this example? It is the second sample, and both answers pass the `int` limit. The second one is the largest answer the bounds allow.

**Example 3:** `T = 1`, field `46340 46340` → `2147395600`

Why this example? This answer is just below 2^31 − 1 = 2147483647. With `46341 46341` the answer is 2147488281, just above it. A test pair like this finds the exact place where an `int` breaks.

| T | Fields | Output lines |
|---|---|---|
| 3 | 4 5, 12 7, 1 1 | 20, 84, 1 |
| 2 | 100000 30000, 1000000000 1000000000 | 3000000000, 1000000000000000000 |
| 1 | 46340 46340 | 2147395600 |

**Observations.**

- The number of output lines is always `T`. Count them on the samples before you submit.
- One case never uses another case's numbers.
- The size of one case is fixed (2 numbers), so the total work grows only with `T`.

### Brute force

A slow but honest way: multiply without `*`. Keep doubling `l` and halving `w`, and add `l` to the answer whenever `w` is odd. This is the old "doubling" method. It takes about 30 rounds for one field, because 10^9 is below 2^30.

```text
READ T
REPEAT T TIMES:
    READ l, w
    area ← 0
    WHILE w > 0:
        IF w is odd THEN area ← area + l
        l ← l + l
        w ← w / 2  (whole number division)
    PRINT area
```

It gives the right answer, and it is a good check for the fast code. But it does 30 rounds of work where 1 multiplication is enough.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ l, w          (64-bit)
    PRINT l * w
```

**A wrong turn: read `T`, then solve once.** Some beginners read `T`, read one field and print one answer. The first sample then prints `20` and stops. The judge expects 3 lines, so it is Wrong Answer, even though the first line is right.

**Another wrong turn: `int l, w;` and then `long long area = l * w;`.** This looks safe, because `area` is 64-bit. But C and C++ work out `l * w` in the type of `l` and `w`, which is `int`. The product overflows first, and only the broken value is copied into `area`. For `100000 30000` it prints `-1294967296`.

> **Note:** Make the inputs 64-bit (`long long l, w;` in C and C++, `long` in Java), or cast one of them: `(long long)l * w`. A 64-bit box on the left of `=` does not fix an `int` product on the right.

## Writing The Solution

Check these before you submit:

- Do you read `T` first, and only once?
- Does your loop run exactly `T` times (`for (int tc = 1; tc <= t; tc++)` or `while (t--)`)?
- Are `l` and `w` 64-bit, so that `l * w` is a 64-bit product?
- Does every answer end with `"\n"` (not `endl`, which is slow in a big loop)?
- In C, do you print with `%lld`?
- In JavaScript, do you use `BigInt`? A `Number` is exact only up to 2^53, and 10^18 is bigger.
- Do the 2 samples print 3 lines and 2 lines?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:field-cells-dry-run]]

| tc | l | w | area | Printed so far |
|---|---|---|---|---|
| 1 | 4 | 5 | 20 | 20 |
| 2 | 12 | 7 | 84 | 20, 84 |
| 3 | 1 | 1 | 1 | 20, 84, 1 |

After round 3 the loop ends, because `tc` would be 4, which is more than `T = 3`.

**What is the time complexity?** O(T): one read and one multiplication per field. With `T = 10^4` that is nothing for the computer. The brute force is O(T × 30), still fast, but 30 times more work.

**What is the space complexity?** O(1). We never keep old fields; each one is read, answered and forgotten.

**Interesting observations.**

- The input has `2T + 1` numbers. Your program must read every one of them, in order.
- If you print the answers with `endl` in C++, the output is right but can be slow when `T` is large. It is not wrong, only slower.

**Common mistakes.**

- Handling only the first case.
- Using `int` for `l` and `w`, so the product overflows.
- Printing the answers on one line.
- In JavaScript, using `Number` for a product near 10^18, which loses the last digits.

> **Note:** A sample with small numbers can pass even with an `int` product. Always make one test of your own with `l = w = 10^9`, and check that you see `1000000000000000000`.

**Related problems.** `rectangle-area-perimeter` is the one-case version of this problem from an earlier chapter. `t-cases-even-or-odd` is the next problem: the same `T` shape, with a decision inside each case. `t-cases-sum-of-list` adds a list to each case.

**Interview follow-up.** What if the statement asked for `Field #i: area` on each line? Then you need the case number. The `for (int tc = 1; tc <= t; tc++)` form gives it to you for free; `while (t--)` does not, because `t` counts down.

**Read `T` once, loop exactly `T` times, keep `l` and `w` in 64 bits, and print each answer on its own line.**
