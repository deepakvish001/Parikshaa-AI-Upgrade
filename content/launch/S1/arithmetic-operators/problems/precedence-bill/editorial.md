## Problem

**An item costs `p` rupees, a parent buys `q` of them, and the shop gives `d` percent off. The discount is cut to whole rupees. Print the amount to pay: `p × q` minus `p × q × d / 100`.**

```text
Input:  45 7 15
Output: 268
```

The formula is given to you. The lesson here is the **order** in which the computer works it out. With whole numbers, the same maths written in a different order gives a different bill.

## Understand The Problem

**Input.** One line with 3 whole numbers. The starter has already read them into `int` variables.

- `p` is the price of one item, from 1 to 10^4 rupees.
- `q` is how many items, from 1 to 100.
- `d` is the discount in percent, from 0 to 100. A `d` of 0 means no discount, and 100 means the items are free.

**How big can the numbers get?** The full price `p × q` is at most 10^4 × 100 = 10^6. The biggest product we build is `p × q × d`, at most 10^6 × 100 = 10^8. The largest `int` is 2147483647, about 2 × 10^9, so `int` is safe everywhere.

**Output.** One whole number: the amount to pay.

**Process.** 3 steps, in this order: full price, discount, amount to pay.

> **Note:** "Cut to whole rupees" is exactly what `/` does with whole numbers. 4725 / 100 is 47, not 47.25 and not 48. So the statement is asking for integer division, done once, on the discount.

The key word is **once**. If the computer cuts in the middle of the work, the lost part can grow later.

## Coming Up With The Solution

Let us work out a few bills by hand, the way the shop computer does.

**Example 1:** `120 5 10` → `540`

Why this example? It is the first sample, and a clean one. Full price 120 × 5 = 600. Discount 600 × 10 / 100 = 6000 / 100 = 60. Pay 600 − 60 = 540. Nothing is cut, so almost any order of operations gives 540. That is why a sample like this can fool you.

**Example 2:** `45 7 15` → `268`

Why this example? It is the second sample, and the cut matters. Full price 45 × 7 = 315. Discount 315 × 15 = 4725, then 4725 / 100 = 47 (the 0.25 is cut). Pay 315 − 47 = 268.

**Example 3:** `99 1 50` → `50`

Why this example? It shows what dividing first does. The right way: 99 × 50 = 4950, 4950 / 100 = 49, pay 99 − 49 = 50. The wrong way, `99 / 100 * 50`, starts with 99 / 100 = 0, so the discount is 0 and the bill is 99. The whole discount vanished.

**Example 4:** `7 3 50` → `11`

Why this example? Full price 21, discount 21 × 50 / 100 = 1050 / 100 = 10, pay 11. If you instead cut the amount to pay, 21 × 50 / 100 also gives 10, and you would print 10. The statement says the **discount** is cut, so the parent pays 11.

**Observations.**

- `*` and `/` are on the same level, so they run left to right. `total * d / 100` means `(total * d) / 100`: multiply first, then divide. That is what we want.
- `total / 100 * d` means `(total / 100) * d`. The cut happens first, and then `* d` makes the loss up to 100 times bigger.
- Brackets change the order. `total * (d / 100)` works out `d / 100` first, and that is 0 for every `d` below 100.

### Brute force

Find the discount in the slowest, most literal way. "How many whole rupees fit into `total × d / 100`?" is the same as "how many times can I take 100 away from `total × d`?":

```text
total ← p × q
left ← total × d
discount ← 0
WHILE left ≥ 100:
    left ← left − 100
    discount ← discount + 1
PRINT total − discount
```

This never divides at all, so it cannot divide too early. It is a good checker. But it needs a loop, and it can take up to 10^6 steps, while one `/` does the same in 1 step.

### Optimal

Follow the statement, in order, with no brackets around `d / 100`:

```text
READ p, q, d
total ← p × q
discount ← total × d / 100      (multiply first, then divide)
pay ← total − discount
PRINT pay
```

**A wrong turn.** "A percent is a fraction, so I will write `d / 100` first." In code that is `total * (d / 100)`. For `45 7 15`, `15 / 100` is 0, the discount is 0, and the program prints 315. On paper `d / 100` is 0.15, but with whole numbers it is 0.

**Another wrong turn.** "I will make the bill smaller first: `total / 100 * d`." For `45 7 15`, 315 / 100 = 3, and 3 × 15 = 45, so the program prints 315 − 45 = 270. The right discount was 47. The cut happened before the multiply, and the multiply grew the error.

> **Note:** The lesson rule in one line: **multiply before you divide** when you want a percentage of a whole number. Let the single cut happen at the very end.

There is one more subtle trap. Some people compute what is left to pay directly: `p * q * (100 - d) / 100`. In real maths that is the same. With cutting it is not, because now the **pay** is cut instead of the discount. For `45 7 15` it gives 26775 / 100 = 267, not 268. Read which number the statement cuts.

## Writing The Solution

The work is 3 short lines. Check these before you submit:

- Is the full price `p * q`?
- Is the discount `total * d / 100`, with the multiply before the divide and no brackets around `d / 100`?
- Do I cut the discount, not the amount to pay?
- In JavaScript, did I use `Math.floor(total * d / 100)`? JS `/` keeps the fraction.
- Do I print only the number?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `120 5 10`.

[[visual:notebook-bill-dry-run]]

| Step | p | q | d | total | discount | pay | printed |
|---|---|---|---|---|---|---|---|
| read | 120 | 5 | 10 | – | – | – | – |
| total | 120 | 5 | 10 | 600 | – | – | – |
| discount | 120 | 5 | 10 | 600 | 60 | – | – |
| pay | 120 | 5 | 10 | 600 | 60 | 540 | – |
| print | 120 | 5 | 10 | 600 | 60 | 540 | `540` |

Now run the second sample `45 7 15` on paper with the same table. total = 315, discount = 47, pay = 268. Then try the wrong order: discount = 315 / 100 × 15 = 45. One row changes, and the bill is 2 rupees off.

**What is the time complexity?** O(1). 2 multiplications, 1 division and 1 subtraction, for any input.

**What is the space complexity?** O(1): a few `int` boxes.

**Interesting observations.**

- The biggest number inside the work is `total × d`, not the answer. Always check the largest **middle** value for overflow, not only the input and the output.
- When `d` is 0 or 100, every order gives the same answer. Only "in between" percents show the bug.
- Rupees cut in the shop's favour or the parent's favour? Here the discount is cut down, so the parent pays a little more. Real shops write such rules down.

**Common mistakes.**

- `total / 100 * d`: dividing first.
- `total * (d / 100)`: brackets that force the divide first.
- `total * (100 - d) / 100`: cutting the wrong number.
- Testing only with round numbers like `120 5 10`.

> **Note:** When a formula has both `*` and `/`, try one input where the division is not exact, like 4725 / 100. Round inputs hide order bugs.

**Related problems.** `percentage-of-marks` finds a percentage of a total with the same "multiply first" rule. `clock-after-minutes` also chains `/` and `%` where the order matters.

**Interview follow-up.** What if the shop rounded the discount to the nearest rupee instead of cutting it? With whole numbers you can write `(total * d + 50) / 100`: adding half of 100 before cutting turns a cut into a round. For 4725 that gives 4775 / 100 = 47, and for 4750 it gives 48.

**With whole numbers, multiply first and divide last, so the part after the point is cut only once.**
