## Problem

**A student attended `a` classes out of `t`, and `f` is 1 if the student has a medical certificate. Print `ALLOWED` if attendance is at least 75%, or at least 60% with `f = 1`. Otherwise print `DETAINED`.**

```text
Input:  13 20 1
Output: ALLOWED
```

The rule sounds easy, and the logic part really is: 2 ways in, joined by `||`. The trap is the word "percent". The first idea most of us have is `a / t * 100`, and in C++, Java and C that line is broken for every student who missed even 1 class. This problem is about checking a percent with whole numbers only, and about putting the `&&` and the `||` in the right places.

## Understand The Problem

**Input.** One line with 3 whole numbers `a t f`. The starter has already read them.

- Can `a` be 0? **Yes.** A student who came to no class has 0%, and is `DETAINED` even with a certificate.
- Can `a` equal `t`? **Yes.** That is full attendance, 100%, and it is always `ALLOWED`.
- Is there rounding? **No.** 149 out of 200 is 74.5%, and 74.5% is not "at least 75%".
- Is exactly 75% enough? **Yes.** "At least" includes the limit itself. The same holds for exactly 60% with a certificate.
- Does `f = 1` help a student who already has 75%? It does not need to. The student is in either way.

**Output.** One word: `ALLOWED` or `DETAINED`, in capital letters.

**Process.** Work out 2 true-or-false facts, "at least 75%" and "certificate and at least 60%". The student is in if either fact is true.

> **Note:** "At least 75%" is `>=`, not `>`. Every time a statement says "at least" or "at most", write the limit on a scrap of paper and test that exact value.

## Coming Up With The Solution

Before any code, let us settle how to test "at least 75%" without a calculator. Attendance is `a / t`. We want `a / t >= 75 / 100`. Both sides are positive, so we can multiply both sides by `100 * t`, and the comparison keeps its direction:

`a * 100 >= 75 * t`

There is no division left, so there is nothing to round and nothing to lose. The 60% check becomes `a * 100 >= 60 * t` in the same way.

**Example 1:** `13 20 1` → `ALLOWED`

Why this example? It is the first sample. `13 * 100 = 1300` and `75 * 20 = 1500`, so the 75% check fails. The certificate is there, and `60 * 20 = 1200`, so `1300 >= 1200` is true. The student is in by the second way.

**Example 2:** `149 200 0` → `DETAINED`

Why this example? It is the second sample, and it is 74.5%. `14900 >= 15000` is false. There is no certificate. Code that rounds the percent to the nearest whole number gets 75 and wrongly says `ALLOWED`.

**Example 3:** `3 4 0` → `ALLOWED`

Why this example? It is exactly 75%. `300 >= 300` is true. Code with `>` instead of `>=` says `DETAINED` here.

**Example 4:** `4 4 0` → `ALLOWED`

Why this example? Full attendance with no certificate. It catches brackets in the wrong place, as a wrong turn below shows.

**Observations.**

- Both checks are whole-number comparisons. No `double` is needed.
- The 60% check needs both parts: `f == 1 && a * 100 >= 60 * t`.
- The 2 ways are joined by `||`, because any one of them is enough.
- The largest product is `100 * 1000000`, which is 10^8. That fits in an `int`, but the starter uses `long long` so the same code stays safe if the limits ever grow.

### Brute force

Take the rule word for word. Make the exact fraction `a / t` with a fraction type (Python has `Fraction`), and compare it with the fractions 75/100 and 60/100:

```text
share ← a / t as an exact fraction
allowed ← false
IF share >= 75/100: allowed ← true
IF f = 1 AND share >= 60/100: allowed ← true
PRINT "ALLOWED" if allowed, else "DETAINED"
```

It is correct, because a fraction type never rounds. But it needs a library, and C has nothing like it. It is a good checker, not the solution to write.

### Optimal

```text
READ a, t, f
full    ← a * 100 >= 75 * t
medical ← f = 1 AND a * 100 >= 60 * t
IF full OR medical:
    PRINT "ALLOWED"
ELSE:
    PRINT "DETAINED"
```

**A wrong turn: `a / t * 100`.** In C++, Java and C, `a / t` with 2 whole numbers is integer division. For any `a < t`, it is 0. So `13 / 20 * 100` is `0 * 100`, which is 0, and almost every student is `DETAINED`. Only full attendance gives 100. Sample 1 prints `DETAINED`.

> **Note:** Writing `a * 100 / t >= 75` happens to work, because the multiplication comes first and cutting off the decimals cannot carry a number across a whole limit like 75. But one swap of the order breaks it again, and a limit like 62.5% would break it too. Comparing `a * 100 >= 75 * t` is exact, always, with nothing to remember.

**Another wrong turn: brackets around the 2 limits.** Writing `(a * 100 >= 75 * t || a * 100 >= 60 * t) && f == 1` puts both limits in one group and then asks for the certificate. Now a student with 100% and no certificate is `DETAINED`. For `4 4 0` it prints `DETAINED`.

**A third wrong turn: `||` before the certificate.** Writing `full || f == 1 || a * 100 >= 60 * t` lets in every student with a certificate, even with 0 classes. The certificate and the 60% belong together with `&&`.

Did you notice that `full || f == 1 && a * 100 >= 60 * t`, with no brackets at all, is correct? `&&` is done before `||`, so it already means `full || (f == 1 && ...)`. Still, write the brackets. They cost nothing and they show your meaning.

## Writing The Solution

Check these before you submit:

- Do you compare `a * 100` with `75 * t`, with no division anywhere?
- Do you use `>=` for both limits?
- Are the certificate and the 60% check joined with `&&`?
- Are the 2 ways joined with `||`?
- Do you print `ALLOWED` and `DETAINED` in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `13 20 1`.

[[visual:attendance-dry-run]]

| Step | a | t | f | full | medical | ans |
|---|---|---|---|---|---|---|
| read | 13 | 20 | 1 | – | – | – |
| full | 13 | 20 | 1 | false | – | – |
| medical | 13 | 20 | 1 | false | true | – |
| decide | 13 | 20 | 1 | false | true | ALLOWED |

`full` is false because 1300 is less than 1500. `medical` is true because `f` is 1 and 1300 is at least 1200. One true is enough for `||`, so `ALLOWED` is printed.

**What is the time complexity?** O(1): 2 multiplications on each side and a few comparisons, whatever the input. The brute force is also O(1), but it builds fraction objects.

**What is the space complexity?** O(1): 3 numbers and 2 `bool` boxes.

**Interesting observations.**

- Cross-multiplying turns any "at least p%" into `a * 100 >= p * t`. It works for any percent limit, as long as both sides are positive.
- The same trick compares 2 fractions: `x1 / y1 >= x2 / y2` is `x1 * y2 >= x2 * y1` when `y1` and `y2` are positive.
- The products can grow fast. With `t` up to 10^9, `a * 100` would be 10^11, which does not fit in an `int`.

**Common mistakes.**

- Writing `a / t * 100`, which is 0 for every student who missed a class.
- Writing `>` where the rule says "at least".
- Grouping the 2 limits together and then asking for the certificate.
- Letting the certificate in on its own, without the 60% part.
- Rounding the percent before comparing.

> **Note:** Test the exact limits: `3 4 0` (exactly 75%), `3 5 1` (exactly 60% with a certificate) and `3 5 0` (60% without one). Then test 1 class below each limit.

**Related problems.** `roman-digit-value` is another decision with exact cases, this time with `switch`. `bank-interest-tiers` also compares money with limits, where the edge value decides the band.

**Interview follow-up.** What if the college wanted to print how many more classes the student must attend to reach 75%, if the next classes are all attended? You would need the smallest `x` with `(a + x) * 100 >= 75 * (t + x)`. Solve it for `x` on paper, and use ceiling division with whole numbers.

**To check a percent, never divide: compare `a * 100` with `p * t`, use `>=` for "at least", and join each way in with `||`.**
