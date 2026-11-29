## Problem

**Given `m` minutes (0 to 10^9), print the time in hours rounded to the nearest whole hour. Exactly 30 extra minutes rounds up. Use only whole-number operations.**

```text
Input:  150
Output: 3
```

The lesson gave 3 whole-number tools: floor `a / b`, ceil `(a + b − 1) / b` and nearest `(a + b / 2) / b`. They look alike, and this problem is about choosing the right one and not mixing it up with the others.

## Understand The Problem

**Input.** One line with 1 whole number `m`. The starter has already read it into an `int` variable.

- Can `m` be 0? **Yes.** The answer is then 0.
- Can `m` be less than 30? **Yes.** Then it rounds down to 0 hours.
- How big can `m + 30` get? At most 1000000030. The `int` limit is 2147483647, so it fits.
- Can `m` be negative? **No.** So the simple "add half, then cut" rule is safe here.

**Output.** One whole number, the rounded hours.

**Process.** Split `m` into full hours and extra minutes: 150 is 2 hours and 30 minutes. The extra minutes are 0 to 59. If they are 30 or more, we go up one hour. If they are 29 or less, we stay. On a clock, this is "which hour mark is closer", with the exact middle going up.

> **Note:** Floor, ceil and nearest differ only in what you add before the cut. Floor adds 0. Ceil adds `b − 1`, so any extra minute goes up. Nearest adds `b / 2`, so only 30 or more extra minutes go up.

## Coming Up With The Solution

Let us try some totals by hand.

**Example 1:** `135` → `2`

Why this example? It is the first sample. 135 is 2 hours and 15 minutes. 15 is less than 30, so we stay at 2. With the formula: 135 + 30 = 165, and 165 / 60 = 2 (it cuts 2.75 to 2).

**Example 2:** `150` → `3`

Why this example? It is the second sample, and it is the exact middle. 150 + 30 = 180, and 180 / 60 = 3. This is the test that separates correct rounding from almost-correct rounding. `m / 60` gives 2. `(m + 29) / 60` gives 179 / 60 = 2. Python's `round(2.5)` gives 2.

**Example 3:** `29` and `30`

Why this example? These are the two sides of the first border. 29 + 30 = 59, and 59 / 60 = 0. 30 + 30 = 60, and 60 / 60 = 1. One minute more changes the answer, exactly at 30, as the report wants.

**Example 4:** `1000000000` → `16666667`

Why this example? It is the largest input. 10^9 minutes is 16666666 hours and 40 minutes, so it rounds up. 10^9 + 30 = 1000000030 fits in `int`, so no `long long` is needed. Always check the size after you add something.

**Observations.**

- Adding 30 moves every total with 30 to 59 extra minutes past the next hour mark. It never moves a total with 0 to 29 extra minutes past it.
- So after adding 30, one floor division does the rounding for us.
- The 3 rules agree when `m` is an exact number of hours: 60, 120, 180 give the same answer with floor, ceil and nearest.
- Another way to write the same answer: `m / 60 + (m % 60) / 30`. The second part is 1 when the extra minutes are 30 to 59, and 0 otherwise.

### Brute force

Use the definition with exact fractions. "Round half up" means: add one half, then round down. Python's `Fraction` keeps it exact:

```text
x ← exact fraction m / 60
PRINT floor(x + 1/2)
```

For 150 this is 5/2 + 1/2 = 3, and the floor is 3. It is clearly right, so it is a good checker. But C, C++ and Java have no fractions built in, and it hides the simple idea.

### Optimal

```text
READ m
shifted ← m + 30
h       ← shifted / 60      (whole-number division)
PRINT h
```

In one line: `(m + 30) / 60`. In Python, write `//`. In JavaScript, `/` keeps the fraction, so use `Math.floor((m + 30) / 60)`.

**A wrong turn.** `m / 60`. It passes the first sample and gives 2 for `150`. That is the floor: only full hours. The report asked for the nearest.

**Another wrong turn.** `(m + 29) / 60`. It copies the "one less" from the ceil trick `(a + b − 1) / b` and uses 29 in place of 30. But that sends exactly 30 extra minutes down: `150` gives 2. The rule for nearest is `+ b / 2`, which is `+ 30`.

**A sneaky wrong turn.** Python's `round(m / 60)`. It brings decimals in, and Python's `round` sends an exact half to the **even** number. So `round(2.5)` is 2, `round(4.5)` is 4 and `round(0.5)` is 0. The report wants 3, 5 and 1. This rule is called banker's rounding, and it is not what our report wants.

> **Note:** Always check the exact middle, the value that ends in 30 here, on purpose. Rounding bugs live there and nowhere else.

## Writing The Solution

Check these before you submit:

- Do I add 30, not 29 and not 59?
- Do I divide by 60 once, with whole-number division?
- Do I avoid `round` and decimals?
- Does `m + 30` fit my type? (Yes: at most 1000000030.)
- Did I test `29` (0), `30` (1), `150` (3) and `0` (0)?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `135`.

[[visual:solar-hours-dry-run]]

| Step | m | shifted | h |
|---|---|---|---|
| read | 135 | – | – |
| shift | 135 | 165 | – |
| divide | 135 | 165 | 2 |

Then `2` is printed. On paper, repeat it for `150`: `shifted` is 180, and `h` is 3. The only difference is 15 minutes, and it crossed the border.

**What is the time complexity?** O(1). One addition, one division, one print. The brute force is also O(1).

**What is the space complexity?** O(1): 3 small `int` boxes.

**Interesting observations.**

- The same shape works for any unit: nearest hundred is `(x + 50) / 100`, nearest dozen is `(x + 6) / 12`. Add half the unit, then cut.
- When the unit is odd, like 7 days, "half" is 3.5. Then `(x + 7 / 2) / 7` adds 3, so 4 extra days round up and 3 round down. Decide on purpose what the middle should do.
- For negative values, "add half, then cut" needs the real floor from the previous problem, not plain `/`.

**Common mistakes.**

- Using `m / 60` (floor) or `(m + 59) / 60` (ceil) instead of nearest.
- Writing `(m + 29) / 60`, which sends exactly 30 minutes down.
- Using Python `round`, which sends halves to the even number.
- Printing `3 hours` instead of `3`.

> **Note:** Before using `round` in any language, check what it does with an exact half. C++ `round(2.5)` is 3, Java `Math.round(2.5)` is 3, but Python `round(2.5)` is 2. The integer formula is the same in every language.

**Related problems.** `floor-division-negatives` shows why "add, then cut" needs care below zero. `round-to-nearest-hundred` uses the same "add half the unit" rule with 100.

**Interview follow-up.** What if `m` could be up to 2.1·10^9? Then `m` still fits in `int`, but `m + 30` might pass 2147483647. You would read `m` into `long long` / `long`, or use the overflow-free form `m / 60 + (m % 60) / 30`, which never adds anything to `m`.

**Nearest is "add half the unit, then cut once": `(m + 30) / 60`, and always test the exact middle.**
