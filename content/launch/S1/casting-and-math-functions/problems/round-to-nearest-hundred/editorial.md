## Problem

**Sakshi has an amount of `n` rupees (0 ≤ n ≤ 10^9). Print it rounded to the nearest 100, where an amount ending in exactly 50 goes up. Use whole numbers only.**

```text
Input:  2750
Output: 2800
```

The lesson showed rounding to the nearest with whole numbers: add half of the step, then cut. Here the step is 100, so we add 50, divide by 100, and multiply back by 100.

## Understand The Problem

**Input.** One line with 1 whole number, `n`. The starter has already read it into an `int`.

- Can `n` be 0? **Yes.** 0 rounds to 0.
- Can `n` be less than 50? **Yes.** 49 is closer to 0 than to 100, so it becomes 0.
- What about exactly 50? It is equally far from 0 and 100. The rule says it goes **up**, to 100.
- How big can the numbers get? `n + 50` is at most 1000000050, and the biggest `int` is 2147483647. So `int` is enough.

**Output.** One whole number, a multiple of 100.

**Process.** Look at the last 2 digits of `n`. If they are 0 to 49, drop them and write 00. If they are 50 to 99, go up to the next hundred. We want to do this without `if`, which we have not learnt yet.

> **Note:** Whole-number division by 100 throws away the last 2 digits. `2750 / 100` is 27, and `27 * 100` is 2700. That always rounds **down**. To round to the nearest, we first move the number up by half a step.

## Coming Up With The Solution

Let us try a few amounts by hand.

**Example 1:** `1234` → `1200`

Why this example? It is the first sample. The last 2 digits are 34, which is below 50, so we go down. With the formula: (1234 + 50) / 100 = 1284 / 100 = 12, and 12 × 100 = 1200.

**Example 2:** `2750` → `2800`

Why this example? It is the second sample, and it is the tie. 2750 is exactly halfway between 2700 and 2800. The rule says go up. The formula gives (2750 + 50) / 100 = 2800 / 100 = 28, and 28 × 100 = 2800.

**Example 3:** `49` → `0`

Why this example? The amount is smaller than 100, and it is just under the tie. (49 + 50) / 100 = 99 / 100 = 0. Nothing is left, so the answer is 0.

**Example 4:** `999999950` → `1000000000`

Why this example? It is a tie near the top. The answer is the biggest allowed value, 10^9. The sum inside is 1000000000, which still fits in `int`.

**Observations.**

- Only the last 2 digits decide the direction. The rest of the number is just carried along.
- Adding 50 turns the last 2 digits 50 to 99 into 100 to 149. That carries 1 into the hundreds. The digits 0 to 49 turn into 50 to 99, which carry nothing.
- After the cut, multiplying by 100 puts the 2 zeros back.
- The answer is never more than 10^9, because `n` is at most 10^9 and 10^9 is itself a multiple of 100.

### Brute force

Find the 2 hundreds around `n` and pick the closer one.

```text
lower ← n − (n % 100)
upper ← lower + 100
IF n − lower < upper − n: PRINT lower
ELSE: PRINT upper
```

On a tie the 2 distances are equal, so it picks `upper`, which is what the rule wants. This needs `if`, which comes later in S1. It is a good checker because it follows the meaning of "nearest" word by word.

### Optimal

```text
READ n
shifted  ← n + 50
hundreds ← shifted / 100      (whole-number division)
rounded  ← hundreds × 100
PRINT rounded
```

In one line: `(n + 50) / 100 * 100`. Since `/` and `*` are on the same level, they run left to right, so the cut happens before the multiplication. That order is important here: the cut is what removes the last 2 digits.

**A wrong turn.** `n / 100 * 100`. It looks like rounding, but it only cuts. 1234 gives 1200, which is right by luck. 2750 gives 2700, which is wrong.

**Another wrong turn.** `(n + 49) / 100 * 100`. It works for every ending except exactly 50. For 2750 it gives 2799 / 100 = 27, so 2700. The tie goes down, but the rule says up. Adding half of the step, 50, is what makes the tie go up.

**A third wrong turn.** `(n + 99) / 100 * 100`. This is the ceil trick from the last problem, and it always rounds up. For 1234 it gives 1300, but 1234 is much closer to 1200.

> **Note:** Rounding to the nearest step `s` has the same shape every time: `(n + s / 2) / s * s`. For the nearest 10, add 5. For the nearest 1000, add 500. Up is `s − 1`, nearest is `s / 2`, down is 0.

## Writing The Solution

Check these before you submit:

- Do I add 50, not 49 and not 99?
- Do I divide with whole-number division (`//` in Python, `Math.floor` in JavaScript)?
- Do I multiply by 100 **after** the division, not before?
- Does `2750` give 2800 and `1234` give 1200?
- Does `0` give 0 and `49` give 0?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `1234`.

[[visual:hundred-round-dry-run]]

| Step | n | shifted | hundreds | rounded |
|---|---|---|---|---|
| read | 1234 | – | – | – |
| shift | 1234 | 1284 | – | – |
| cut | 1234 | 1284 | 12 | – |
| back | 1234 | 1284 | 12 | 1200 |

Then `1200` is printed. Try the same table for `2750`: shifted is 2800, hundreds is 28, and rounded is 2800. The extra 50 was just enough to carry into the next hundred.

**What is the time complexity?** O(1). One addition, one division, one multiplication and one print. The brute force is also O(1), but it needs an `if`.

**What is the space complexity?** O(1): a few `int` boxes.

**Interesting observations.**

- Shops, bills and reports round like this all the time: to the nearest rupee, to the nearest 10 kg, to the nearest lakh.
- If you wrote `(n + 50) * 100 / 100` by mistake, you would get back `n + 50`, because the cut never happens. Order matters.
- Rounding a negative amount is a different story, because whole-number division of negative numbers behaves differently in different languages. Here `n` is never negative.

**Common mistakes.**

- `n / 100 * 100`, which always rounds down.
- `(n + 49) / 100 * 100`, which sends the tie down.
- `(n + 99) / 100 * 100`, which always rounds up.
- Printing `hundreds` (28) and forgetting to multiply back by 100.

> **Note:** For any rounding rule, test the 3 endings around the tie: 49, 50 and 51. Here they should give 0, 100 and 100.

**Related problems.** `packets-needed-ceil` uses the same "add, then cut" shape, but it adds `k − 1` to round up. `percentage-two-decimals` rounds a decimal value when it prints it with 2 decimals.

**Interview follow-up.** What if the rule for a tie were "go to the even hundred", so 2750 goes to 2800 but 2650 goes to 2600? That is called banker's rounding. You would need to look at whether the hundreds digit is even, which needs `if` or a clever use of `%`. Try to write it after you learn `if`.

**To round to the nearest step with whole numbers, add half the step, cut with division, and multiply back.**
