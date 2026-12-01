## Problem

**A deposit `p` rupees, from 1 to 10^12. Below 100000 the rate is 3%. From 100000 up to below 1000000 it is 4%. From 1000000 up it is 5%. The whole amount gets one rate. Print the yearly interest `p * rate / 100`, rounded down to whole rupees.**

```text
Input:  250000
Output: 10000
```

There are 3 bands, so this is an else-if ladder. The ladder is short, but 3 things can still go wrong: the edge values (is exactly 1 lakh in the 3% band or the 4% band?), the order of the rungs, and the size of the answer. A deposit of 10^12 rupees earns 5 * 10^10 rupees, and that number does not fit in an `int`.

## Understand The Problem

**Input.** One line with 1 whole number `p`. The starter has already read it into a 64-bit variable.

- Which band is exactly 100000 in? **The 4% band.** "From 100000" includes 100000.
- Which band is exactly 1000000 in? **The 5% band**, for the same reason.
- Is 99999 in the 4% band? **No.** It is "below 100000", so 3%.
- Does the bank split the amount, like income tax slabs? **No.** The whole amount gets 1 rate. 250000 earns 4% on all of it.
- What about paise? **They are dropped.** 3% of 99999 is 2999.97, and the answer is 2999.

**Output.** One whole number: the interest in rupees, rounded down.

**Process.** Pick the rate from the band of `p`. Multiply, then divide by 100 with integer division.

> **Note:** 1 lakh is 100000 (5 zeros) and 10 lakh is 1000000 (6 zeros). Count the zeros in your code 2 times. A missing zero moves a whole band.

## Coming Up With The Solution

Let us draw the 3 bands on a line, mark the 2 edges, and try amounts on both sides of each edge.

**Example 1:** `250000` → `10000`

Why this example? It is the first sample, and it sits in the middle band. 250000 is at least 100000 but below 1000000, so the rate is 4%. `250000 * 4 / 100 = 10000`.

**Example 2:** `99999` → `2999`

Why this example? It is the second sample, 1 rupee below the first edge. The rate is 3%, and `99999 * 3 = 299997`. Divided by 100, that is 2999.97, and integer division keeps 2999.

**Example 3:** `100000` → `4000`

Why this example? It is exactly on the first edge. With `>=` it is in the 4% band, and the interest is 4000. Code with `>` puts it in the 3% band and prints 3000.

**Example 4:** `1000000000000` → `50000000000`

Why this example? It is the largest deposit. The answer is 5 * 10^10, which is far above the `int` limit of about 2.1 * 10^9. Code that keeps the interest in an `int` prints a wrong number.

**Observations.**

- The bands do not overlap and they cover every amount from 1 up. So exactly 1 rung of the ladder must win.
- For "at least" limits, check the biggest limit first. Then each `else if` only sees amounts below the limits above it.
- `p * rate` is at most `10^12 * 5`, which is 5 * 10^12. It fits in `long long` easily.
- `p * rate / 100` with whole numbers rounds down for positive values, which is what the bank wants.

### Brute force

Write each band with both of its ends, as the bank's notice board says it, and use 3 separate `if`s:

```text
rate ← 0
IF 1 <= p AND p < 100000:       rate ← 3
IF 100000 <= p AND p < 1000000: rate ← 4
IF 1000000 <= p:                rate ← 5
paise ← p * 100 * rate / 100
PRINT paise / 100
```

Each `if` stands alone and checks both ends, so the order does not matter. It is correct, but it repeats every limit 2 times. One typo in a limit, and 2 bands overlap or leave a gap.

### Optimal

```text
READ p
IF p >= 1000000:   rate ← 5
ELSE IF p >= 100000: rate ← 4
ELSE:              rate ← 3
interest ← p * rate / 100   (64-bit, integer division)
PRINT interest
```

Each limit is written only once. The ladder from high to low does the "below" part for free: when we reach `p >= 100000`, we already know `p < 1000000`.

**A wrong turn: `>` at the edges.** Writing `p > 1000000` and `p > 100000` looks almost the same. But "from 100000" includes 100000. With `>`, 1 lakh earns 3000 instead of 4000, and 10 lakh earns 40000 instead of 50000.

**Another wrong turn: the low limit first.** Writing `if (p >= 100000)` as the first rung catches every big deposit too, because 5000000 is also at least 100000. The first true rung wins, so the 5% rung is never reached. 5000000 earns 200000 instead of 250000.

> **Note:** A ladder stops at the first true rung. For "at least" limits, go from the highest limit down. For "below" limits, go from the lowest limit up. Mixing the 2 styles in one ladder is how bands get lost.

**A third wrong turn: an `int` answer.** Writing `int interest = p * rate / 100;` works out the product in 64 bits, because `p` is 64-bit, but then squeezes the result into 32 bits. For `p = 10^12`, the true answer 50000000000 does not fit, and a wrong number is printed.

## Writing The Solution

Check these before you submit:

- Is `p` a `long long` (C, C++) or a `long` (Java)?
- Is the interest also 64-bit, not `int`?
- Does the ladder check 1000000 first, then 100000?
- Do both checks use `>=`?
- Do you divide by 100 only after multiplying by the rate?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `250000`.

[[visual:interest-dry-run]]

| Step | p | rate | interest |
|---|---|---|---|
| read | 250000 | – | – |
| tier | 250000 | 4 | – |
| interest | 250000 | 4 | 10000 |
| print | 250000 | 4 | 10000 |

The first rung asks `250000 >= 1000000`, which is false. The second asks `250000 >= 100000`, which is true, so the rate is 4. Then `250000 * 4 / 100` is 10000.

**What is the time complexity?** O(1): at most 2 comparisons, 1 multiplication and 1 division. The brute force makes 3 checks with 2 parts each, also O(1).

**What is the space complexity?** O(1): the amount, the rate and the answer.

**Interesting observations.**

- If you divide first, `p / 100 * rate`, you lose paise too early. For 99999 that gives `999 * 3 = 2997`, not 2999. Multiply first, then divide.
- Real income tax works in slabs: each part of the income has its own rate. Here the whole amount gets one rate, which is simpler. Read which kind a problem means.
- In JavaScript a `Number` holds whole numbers exactly up to about 9 * 10^15, so 5 * 10^12 is safe.

**Common mistakes.**

- `>` instead of `>=` at an edge.
- The low limit on the first rung, so a higher band is never reached.
- An `int` for the deposit or the interest.
- Dividing by 100 before multiplying by the rate.
- A zero too many or too few in 100000 or 1000000.

> **Note:** Test 99999, 100000, 999999 and 1000000, which are both sides of both edges, then the largest deposit 10^12. These 5 values catch every mistake in the list above.

**Related problems.** `roman-digit-value` is a decision on exact values with `switch`. `time-gap-minutes` turns times into minutes and then decides if the end is on the next day.

**Interview follow-up.** What if the bank paid slab-wise instead: 3% on the first 1 lakh, 4% on the part from 1 lakh to 10 lakh, and 5% on the rest? You would add up 3 pieces, using the smaller of `p` and each limit for each piece. Try it for 250000: the answer is `3000 + 6000 = 9000`.

**For bands with "at least" limits, ladder from the highest limit down with `>=`, multiply before you divide, and keep money in 64 bits.**
