## Problem

**A yearly income `x` in rupees, from 0 to 10^12. Tax it with a made-up slab table: the first 300000 rupees are free, the next 400000 pay 5%, the next 300000 pay 10%, and every rupee above 1000000 pays 20%. Each slab taxes only its own part. Round down to whole rupees and print the total tax.**

```text
Input:  850000
Output: 35000
```

This table is invented for practice. It is not the tax law of India or of any other country. The idea behind it is real, though: a slab table charges a higher rate only on the rupees that go past each line, not on the whole income.

## Understand The Problem

**Input.** One line with 1 whole number `x`. The starter has already read it into a 64-bit variable (`long long` in C and C++, `long` in Java).

Here is the table with its edges:

| Slab | Rupees of income | Rate | Tax when the slab is full |
|---|---|---|---|
| 1 | 1 to 300000 | 0% | 0 |
| 2 | 300001 to 700000 | 5% | 20000 |
| 3 | 700001 to 1000000 | 10% | 30000 |
| 4 | above 1000000 | 20% | no limit |

- Is rupee number 700000 in slab 3? **No.** It is the last rupee of slab 2. Slab 3 starts at rupee 700001.
- How many rupees of `x` fall in slab 2 when `x` is 850000? All 400000 of them, because `x` is past 700000.
- When is rounding needed? Only in the top slab that `x` reaches. A full slab always gives whole rupees (20000 or 30000), so at most 1 part is rounded down.

**Output.** One whole number, the total tax. No commas, no rupee sign.

**Process.** Find the highest slab that `x` reaches. Take the tax of all the full slabs below it, then add the tax on the part of `x` inside that slab.

> **Note:** The tax for an income of 10^12 is about 2 × 10^11, far past 2^31 - 1, the top of a 32-bit `int`. The income itself does not fit in `int` either. Use `long long` in C and C++ and `long` in Java for `x` and for the tax.

## Coming Up With The Solution

**Example 1:** `850000` → `35000`

Why this example? It is the first sample. Slab 1 is free. Slab 2 is full and gives 20000. Slab 3 gets 850000 - 700000 = 150000 rupees, and 10% of that is 15000. The total is 20000 + 15000 = 35000. Code that taxes all of the income at 10% prints 85000 instead.

**Example 2:** `1234567` → `96913`

Why this example? It is the second sample, and it shows the rounding. The full slabs below slab 4 give 20000 + 30000 = 50000. Slab 4 gets 1234567 - 1000000 = 234567 rupees. 20% of that is 46913.4, which rounds down to 46913. The total is 96913.

**Example 3:** `300020` → `1`

Why this example? It sits just past an edge. Slab 2 gets 300020 - 300000 = 20 rupees, and 5% of 20 is exactly 1. If you think "slab 2 starts at 300001, so subtract 300001", you count only 19 rupees. 5% of 19 is 0.95, which rounds down to 0. That is the off-by-one trap.

**Example 4:** `700000` → `20000`

Why this example? The income sits exactly on an edge. The test `x > 700000` is false, so the ladder does not pick slab 3. Slab 2 is just full, so the tax is 20000. Here `>` and `>=` give the same answer, because slab 3 would add 10% of 0 rupees. The edge to fear is the subtraction, not the comparison.

**Observations.**

- The tax of the full slabs below a slab is a fixed number: 0 below slab 2, 20000 below slab 3, and 20000 + 30000 = 50000 below slab 4.
- So each slab needs 3 numbers: `start` (the last rupee of the slab below), `base` (the fixed tax below it) and `rate`. The tax is `base + (x - start) * rate / 100`.
- Multiply first, then divide. `(x - start) * rate / 100` rounds down once, at the end. Writing `(x - start) / 100 * rate` rounds down too early: for 1234567 it gives 46900 instead of 46913 for slab 4.

### Brute force

Do it the way you would on paper: work out each slab's part on its own, tax it, and add up.

```text
READ x
part2 ← min(x, 700000) - 300000, but not below 0
part3 ← min(x, 1000000) - 700000, but not below 0
part4 ← x - 1000000, but not below 0
tax ← part2 * 5 / 100 + part3 * 10 / 100 + part4 * 20 / 100   (each rounded down)
PRINT tax
```

This is the table acted out, so it is a good checker. But every line needs its own `min` and its own "not below 0" rule, and it is easy to get one of them wrong.

### Optimal

```text
READ x
IF x > 1000000:      start ← 1000000, base ← 50000, rate ← 20
ELSE IF x > 700000:  start ← 700000,  base ← 20000, rate ← 10
ELSE IF x > 300000:  start ← 300000,  base ← 0,     rate ← 5
ELSE:                start ← 0,       base ← 0,     rate ← 0
tax ← base + (x - start) * rate / 100   (rounded down)
PRINT tax
```

The ladder asks the biggest question first. As soon as one rung is true, the rest are skipped, so every income lands on exactly 1 rung.

**A wrong turn: the whole income at the top rate.** A first try often reads "income above 1000000 pays 20%" and writes `tax = x * 20 / 100`. That also taxes the first 300000 rupees, which should be free. For 850000 it prints 85000 instead of 35000. A slab rate is only for the rupees inside that slab.

**Another wrong turn: the ladder upside down.** Writing `x > 300000` as the first rung feels natural, because the table is written from the bottom. But 850000 is also above 300000, so the first rung catches it and uses slab 2's rule: 5% of 550000 is 27500. The rungs for slab 3 and slab 4 can never run.

**A third wrong turn: subtracting the first rupee of the slab.** Slab 2 "starts at 300001", so `x - 300001` looks right. But the count of rupees from 300001 up to `x` is `x - 300000`. For 300020 the wrong count gives 0 instead of 1.

> **Note:** With "more than" rules, start the ladder at the highest line and go down. Each rung can then trust that all the rungs above it were false.

## Writing The Solution

Check these before you submit:

- Are `x` and the tax 64-bit (`long long` or `long`)?
- Does the ladder start with `x > 1000000` and go down?
- Is the part inside the slab `x - start`, where `start` is the last rupee of the slab below?
- Do you multiply by the rate before you divide by 100?
- Does the final `else` cover every income up to 300000, with tax 0?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `850000`.

[[visual:tax-dry-run]]

| Step | x | start | base | rate | tax |
|---|---|---|---|---|---|
| read | 850000 | – | – | – | – |
| ladder | 850000 | 700000 | 20000 | 10 | – |
| tax | 850000 | 700000 | 20000 | 10 | 35000 |
| print | 850000 | 700000 | 20000 | 10 | 35000 |

The first rung asks if 850000 > 1000000: false. The second asks if 850000 > 700000: true. It sets the slab 3 numbers, and the last 2 rungs are skipped. Then 20000 + 150000 × 10 / 100 = 35000.

**What is the time complexity?** O(1): at most 3 comparisons and 1 formula, whatever the income. The brute force is O(1) too, with a few more steps.

**What is the space complexity?** O(1): a handful of number boxes.

**Interesting observations.**

- The tax never jumps. At 700000 the ladder could use slab 2 or slab 3, and both give 20000. A slab table is built so that 1 more rupee of income never costs more than 1 rupee of tax.
- The rate on the last rupee is higher than the average rate. For 850000 the last rate is 10%, but 35000 is only about 4% of the income.
- The `base` numbers come from the table: 400000 × 5 / 100 = 20000, and 20000 + 300000 × 10 / 100 = 50000.

**Common mistakes.**

- Taxing the whole income at the top slab's rate.
- Putting the rungs in the wrong order, lowest first.
- Subtracting the first rupee of the slab (`x - 300001`) instead of the last rupee of the slab below.
- Dividing by 100 before multiplying by the rate.
- Keeping `x` or the tax in a 32-bit `int`.

> **Note:** Test the sharp spots of every slab: the edge itself (300000, 700000, 1000000), a few rupees past it (300020, 700010, 1000005), and the largest income, 10^12.

**Related problems.** `calculator-switch` picks one of 5 actions with a `switch` and also needs 64-bit results. `month-days-switch` groups the cases that share one answer.

**Interview follow-up.** What if the table changes every year and has more slabs? Keep the slabs as a list of (start, rate) pairs and walk it from the top, adding the tax of each slab. You will write that with a loop and an array later in the course.

**For a slab table, climb down an else-if ladder from the top slab, add the fixed tax of the full slabs below, tax only the rupees inside the slab, and keep every amount in 64 bits.**
