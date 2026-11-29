## Problem

**A wallet has `b` paise (0 ≤ b ≤ 10^12). It gets `k` recharges (0 ≤ k ≤ 10^6) of `r` paise each (1 ≤ r ≤ 10^6). Print the new balance `b + k × r`.**

```text
Input:  3000000000 2500 1000000
Output: 5500000000
```

The formula is one line, and you could solve it in Class 5. This revision problem is about the **range**. Every value in the answer can pass the largest `int`, so the real task is to choose the right type at every step.

## Understand The Problem

Let us answer the 3 questions on paper: input, process, output.

**Input.** One line with 3 whole numbers. The starter has already read `b` into a 64-bit box (`long long` in C and C++, `long` in Java), and `k` and `r` into `int` boxes.

- Can `b` be 0? **Yes**, an empty wallet.
- Can `k` be 0? **Yes**, a day with no recharge. Then the answer is just `b`.
- Can `r` be 0? **No.** A recharge adds at least 1 paisa.

Now the most important part: the largest value of every step.

| Step | Largest value | Fits in int? |
|---|---|---|
| b | 10^12 | no |
| k × r | 10^12 | no |
| b + k × r | 2 × 10^12 | no |

The largest `int` is 2147483647, a little over 2 × 10^9. All 3 rows are far beyond it.

**Process.** Multiply `k` by `r`, in 64-bit. Add it to `b`, in 64-bit.

**Output.** One whole number, the new balance in paise.

> **Note:** `k` and `r` each fit in an `int`. That is why the starter keeps them as `int`. The danger is not the inputs but the **product**. Two small boxes can make one huge value.

## Coming Up With The Solution

Let us work out a few wallets by hand.

**Example 1:** `45000 4 50000` → `245000`

Why this example? It is the first sample, and everything is small. 4 × 50000 = 200000, and 45000 + 200000 = 245000. Any type works here, so this test alone cannot catch overflow.

**Example 2:** `3000000000 2500 1000000` → `5500000000`

Why this example? It is the second sample. The balance, the product and the answer all pass 2147483647. A program with `int` anywhere on this path fails here.

**Example 3:** `7 1000000 3000` → `3000000007`

Why this example? The balance is tiny, so a program that only made `b` 64-bit feels safe. But `k × r` = 3000000000 does not fit in an `int`. With `int k, r`, C++ works out `k * r` in int, gets a wrong value, and only then adds it to `b`.

**Example 4:** `2147483648 0 1` → `2147483648`

Why this example? There is no recharge, so there is no product at all. But the balance itself is 1 more than the largest `int`. A program that reads `b` with `nextInt()` in Java crashes, and `%d` in C stores a wrong value.

**Observations.**

- The type of a result is decided by the types of its operands, not by the box it goes into. `long long total = b + k * r;` still does `k * r` in int.
- One 64-bit operand is enough to make a multiply 64-bit. `1LL * k * r` turns the first step into `long long`, and the rest follows.
- In Python, whole numbers grow as needed and never overflow. In JavaScript, `Number` is exact up to about 9 × 10^15, and our largest answer is 2 × 10^12, so plain numbers are fine.

> **Note:** In C++, signed `int` overflow is undefined behaviour. In practice it usually wraps around, and `2500 * 1000000` becomes `-1794967296`. Then `3000000000 + (-1794967296)` prints `1205032704`. The program does not crash: it quietly prints a wrong number.

### Brute force

Do what the travel desk does: recharge one at a time. Start from `b` and add `r`, `k` times.

```text
READ b, k, r
balance ← b
REPEAT k times:
    balance ← balance + r
PRINT balance
```

In Python this is safe, because Python's whole numbers never overflow. It does up to 10^6 steps, which is fine for a checker. You do not know loops yet, so treat this only as the tester's tool.

### Optimal

```text
READ b (64-bit), k, r
added ← (64-bit) k × r
total ← b + added
PRINT total
```

In C and C++ write `1LL * k * r`. In Java write `(long) k * r`. The cast sits on `k`, the first operand, so the multiply itself happens in 64-bit.

**A wrong turn.** `long long total = b + k * r;` in C++ with `int k, r`. It looks right, because `total` is `long long` and so is `b`. But `k * r` is worked out first, in int, and overflows. Example 3 prints a wrong value.

**Another wrong turn.** `int b = in.nextInt();` in Java. The input `3000000000` does not fit, so `Integer.parseInt` throws an error and the program crashes. Read `b` with `in.nextLong()`.

**A third wrong turn.** `(long) (k * r)` in Java. The brackets make `k * r` run first, in int. The cast then widens a value that is already wrong.

## Writing The Solution

Check these before you submit:

- Is `b` in a 64-bit type, read with `nextLong()` or `%lld`?
- Does the multiply start with a 64-bit operand: `1LL * k * r` or `(long) k * r`?
- Is the cast on `k`, not on `(k * r)`?
- Do I print with `%lld` in C?
- Does `7 1000000 3000` print `3000000007`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `45000 4 50000`.

[[visual:wallet-dry-run]]

| Step | b | k | r | added | total |
|---|---|---|---|---|---|
| read | 45000 | 4 | 50000 | – | – |
| added | 45000 | 4 | 50000 | 200000 | – |
| total | 45000 | 4 | 50000 | 200000 | 245000 |

Then the program prints `245000`. Now do the same table for the second sample on paper: the `added` column holds 2500000000. That is the cell where an `int` would break.

**What is the time complexity?** O(1). 1 multiplication, 1 addition and 1 print. The brute force is O(k), up to 10^6 additions.

**What is the space complexity?** O(1): a few number boxes.

**Interesting observations.**

- The range table is a 1-minute habit that catches most overflow bugs before you write any code.
- A small sample can hide an overflow. The judge's hidden tests always include the largest values, so you should too.
- Keeping money in paise avoids decimals. That is a common trick in real billing code: store the smallest unit as a whole number.

**Common mistakes.**

- `int` product: `b + k * r` with `int k, r`.
- Reading `b` as an `int`.
- Casting too late: `(long) (k * r)`.
- Printing a `long long` with `%d` in C.

> **Note:** Before you submit, run your code once on the largest input from the constraints, like `1000000000000 1000000 1000000`. If it does not print `2000000000000`, some step is still in int.

**Related problems.** `name-age-next-year` is also "add to what was there", with tiny numbers and the care in the reading instead. `rice-bags-and-loose` splits a large stock with `/` and `%`, where the type check matters again.

**Interview follow-up.** What if `k` and `r` could each be up to 10^10? Then `k × r` could reach 10^20, which passes even the 64-bit limit of about 9.2 × 10^18. You would need a big-number type (Python's `int`, Java's `BigInteger`) or a check that warns before the multiply. Knowing where each type ends is the first step.

**Write the largest value of every step, and widen to 64-bit before the multiply, not after.**
