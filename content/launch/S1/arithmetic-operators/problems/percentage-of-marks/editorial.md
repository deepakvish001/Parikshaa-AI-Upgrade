## Problem

**A student got `o` marks out of `t` (1 ≤ t ≤ 1000, 0 ≤ o ≤ t). Print the percentage `o × 100 / t`, cut down to a whole number, never rounded up.**

```text
Input:  437 500
Output: 87
```

The formula is one line. The whole lesson is in the **order** of that line. With whole numbers, `o * 100 / t` and `o / t * 100` look the same on paper but give very different answers in code.

## Understand The Problem

**Input.** One line with 2 whole numbers, `o` and `t`. The starter has already read them into `int` variables.

- How big can `o × 100` be? At most 1000 × 100 = 100000. That fits easily in `int`.
- Can `o` be 0? **Yes.** The answer is then 0.
- Can `o` equal `t`? **Yes**, full marks. The answer is then 100.
- Can `t` be 0? **No.** `t` is at least 1, so we never divide by zero.

**Output.** One whole number from 0 to 100, with no `%` sign.

**Process.** In maths class, a percentage is "out of 100": you scale `o / t` up to a total of 100. The school's rule then cuts the result down to a whole number. 87.4 becomes 87, and 66.67 becomes 66, not 67.

> **Note:** "Cut down, not rounded" is exactly what whole-number division does. `43700 / 500` in C, C++ or Java is already `87`. So if we arrange the formula well, the language does the cutting for us.

## Coming Up With The Solution

Let us try some marks by hand.

**Example 1:** `437 500` → `87`

Why this example? It is the first sample. 437 × 100 = 43700, and 43700 / 500 = 87.4, so the answer is 87. Now try the other order: 437 / 500 = 0 in whole numbers, and 0 × 100 = 0. Same formula, wrong order, answer 0.

**Example 2:** `2 3` → `66`

Why this example? It is the second sample. 200 / 3 = 66.67. It checks the "cut, not rounded" rule: a program that rounds prints 67.

**Example 3:** `999 1000` → `99`

Why this example? 99.9 is very close to 100, but it is cut to 99. Only full marks give 100.

**Example 4:** `29 100` → `29`

Why this example? It looks too easy: 29 out of 100 is 29%. But a program that uses decimals, like `int(29 / 100 * 100)` in Python, prints 28. The decimal value of 29 / 100 is not stored exactly, and the product comes out as 28.999999999999996.

**Observations.**

- If `o < t`, then whole-number `o / t` is 0. So "divide first" gives 0 for every student who did not get full marks.
- Multiplying first keeps all the information until the very last step. The only cut happens once, at the end.
- `o * 100` never passes 100000, so multiplying first is safe here. In other problems, check the size before you multiply.
- The answer never passes 100, because `o ≤ t`.

### Brute force

Use the meaning of the cut directly. The answer is the biggest whole `p` that is not more than the real percentage. "p ≤ o / t × 100" is the same as "p × t ≤ o × 100", which needs no decimals:

```text
p ← 100
WHILE p × t > o × 100: p ← p − 1
PRINT p
```

It tries at most 101 values and uses only whole numbers. It needs a loop, which comes later, but it is a solid checker.

### Optimal

```text
READ o, t
scaled ← o * 100
p      ← scaled / t      (whole-number division)
PRINT p
```

In one line: `o * 100 / t`. Since `*` and `/` are on the same level, they run left to right, so `o * 100` happens first. That is exactly the order we need, with no brackets.

**A wrong turn.** `o / t * 100`. Left to right, `o / t` runs first. For 437 / 500 the whole-number answer is 0, and the `* 100` cannot bring back what was thrown away. Every student gets 0, and full marks get 100. The lesson warned about this: "Multiply first."

**Another wrong turn.** Rounding: `round(o * 100 / t)` in Python. It gives 87 for the first sample, so it looks right. But for `2 3` it gives 67, and for `199 200` it gives 100. The rule says cut, and rounding is a different rule.

**A sneaky wrong turn.** Decimals: `int(o / t * 100)` in Python, or `(int)((double)o / t * 100)` in C++. Most of the time it works. But computers store decimals in binary, and 0.29 cannot be stored exactly. The product is 28.999999999999996, and the cut gives 28.

> **Note:** When the answer is a whole number, keep every step in whole numbers. Decimals are useful for measuring, but for exact counting they bring tiny errors, and a cut turns a tiny error into a wrong answer.

## Writing The Solution

Check these before you submit:

- Do I multiply by 100 **before** dividing by `t`?
- Do I use whole-number division (`//` in Python, `Math.floor` in JavaScript)?
- Do I avoid `round` and decimals?
- Is the output only the number, with no `%` sign?
- Did I test `2 3` (66, not 67) and `29 100` (29, not 28)?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `437 500`.

[[visual:report-card-dry-run]]

| Step | o | t | scaled | p |
|---|---|---|---|---|
| read | 437 | 500 | – | – |
| scale | 437 | 500 | 43700 | – |
| divide | 437 | 500 | 43700 | 87 |

Then `87` is printed. Compare with the wrong order on paper: the first step would be `437 / 500` = 0, and the table would show 0 in every later column.

**What is the time complexity?** O(1). One multiplication, one division, one print. The brute force tries up to 101 values, which is O(100).

**What is the space complexity?** O(1): 4 small `int` boxes.

**Interesting observations.**

- In maths, `o / t × 100` and `o × 100 / t` are equal. In code with whole numbers, they are not. Order matters because each `/` cuts.
- The same "multiply first" rule shows up whenever you scale: a discount `price * 30 / 100`, a share `money * k / n`, a temperature change like `c * 9 / 5`.
- If you ever need rounding to the nearest instead of a cut, you can still stay in whole numbers: `(o * 100 + t / 2) / t`. That is a different rule from this problem's.

**Common mistakes.**

- `o / t * 100`, which gives 0 or 100.
- `round(...)`, which gives 67 for `2 3`.
- Decimals with `int(...)`, which gives 28 for `29 100`.
- Printing `87%` or `87.4`.

> **Note:** Before you write a formula with `/`, ask: "Is any value cut too early here?" If yes, move the multiplications to the left of the division.

**Related problems.** `celsius-to-fahrenheit-int` needs `c * 9 / 5` in the same multiply-first order. `precedence-bill` practises the order of `*`, `/` and `+` in a shop bill.

**Interview follow-up.** What if `t` could be up to 10^9 and `o` up to `t`? Then `o * 100` can reach 10^11, which does not fit in `int`. You would keep `o` and the product in `long long` / `long`, or think about the order again. Multiply-first is right, but always check how big the product can get.

**Multiply first, divide last, stay in whole numbers: then `/` cuts exactly once, where the rule wants it.**
