## Problem

**A price `p` (1 ≤ p ≤ 10^6). Coupon A takes `x` rupees off (0 ≤ x ≤ p). Coupon B takes `y` percent off (0 ≤ y ≤ 100), with the discount rounded down. Print the coupon with the lower final price, `A` on a tie, and that price on the next line.**

```text
Input:  1200 200 15
Output: A
        1000
```

This is a real shopping question: is "200 rupees off" better than "15 percent off"? It depends on the price. We work out both final prices, then one `if ... else` picks the lower one. The hard part is the small print: the rounding of coupon B, and the rule for a tie.

## Understand The Problem

**Input.** One line with 3 whole numbers `p x y`. The starter has already read them into `int` variables.

- Can `x` be 0, or the whole price? **Yes.** `x = p` makes the item free with coupon A.
- Can `y` be 0 or 100? **Yes.** 100 percent off makes it free with coupon B.
- How big can `p × y` get? At most 10^6 × 100 = 10^8. That fits in `int`, whose limit is about 2.1 × 10^9.
- Can a final price be negative? **No.** `x ≤ p`, and the discount of B is at most `p`.

**Output.** 2 lines: the letter `A` or `B`, then the final price.

**Process.** Find `p - x` and `p - p × y / 100`. Choose the lower one. If they are equal, choose A.

> **Note:** "Rounded down" means plain whole-number division. 999 × 15 / 100 is 149.85, and the discount is 149 rupees, not 150. In C, C++ and Java, `p * y / 100` with `int` values does this by itself. In Python use `//`, and in JavaScript use `Math.floor`.

## Coming Up With The Solution

Let us work out a few bills by hand.

**Example 1:** `1200 200 15` → `A`, `1000`

Why this example? It is the first sample. Coupon A gives 1200 − 200 = 1000. Coupon B takes 1200 × 15 / 100 = 180, so it gives 1020. 1000 is lower, so A wins.

**Example 2:** `800 100 20` → `B`, `640`

Why this example? It is the second sample, and B wins this time. A gives 700. B takes 160 and gives 640. So the answer really does depend on the numbers.

**Example 3:** `1000 100 10` → `A`, `900`

Why this example? It is a tie. A gives 900, and B takes 100 and also gives 900. The rule says a tie goes to A. This one example decides between `<` and `<=`.

**Example 4:** `999 0 15` → `B`, `850`

Why this example? It tests the rounding. A gives 999. B's discount is 149.85, rounded down to 149, so B gives 850. Code that rounds to the nearest rupee prints 849.

**Observations.**

- We want the **lower** price, so the test is `priceB < priceA`. When it is true, B is strictly cheaper.
- When it is false, A is cheaper **or** equal. Both of those must print A. So the `else` handles the tie for free, with no extra `if`.
- This is the "2 outputs" shape from the lesson: one `if`, one `else`, and each block prints its own 2 lines.

### Brute force

Do it the long way. Find B's discount by counting whole rupees: the biggest `d` with `d × 100 ≤ p × y`. Then list the offers in the order A, B, and keep the first one with the lowest price:

```text
d ← 0
WHILE (d + 1) × 100 ≤ p × y:
    d ← d + 1
best ← ("A", p − x)
IF p − d < price of best:
    best ← ("B", p − d)
PRINT name of best
PRINT price of best
```

It follows the definition of "rounded down" word for word, which makes it a good checker. But the loop can run up to 10^6 times, against one division.

### Optimal

```text
READ p, x, y
priceA ← p − x
priceB ← p − (p × y) / 100      (whole-number division)
IF priceB < priceA:
    PRINT "B"
    PRINT priceB
ELSE:
    PRINT "A"
    PRINT priceA
```

**A wrong turn: picking the bigger price.** Writing `priceB > priceA` because "bigger discount" and "bigger number" get mixed up in the head. For `1200 200 15` it picks B and 1020, the worse deal. Always say out loud what you want: the lower final price.

**Another wrong turn: `<=` instead of `<`.** `if (priceB <= priceA)` looks harmless, and both samples pass. But on the tie `1000 100 10` it prints `B`. The statement asked for `A` on a tie.

**A third wrong turn: rounding with a double.** `Math.round(p * y / 100.0)` in Java, or `round()` in Python, rounds 149.85 up to 150. The shop rounds down. For `999 0 15` this code prints 849 instead of 850.

> **Note:** Each block here prints 2 lines, so the braces matter. Without braces, only the first line belongs to the `if`, and the second line would run for every input. Keep both prints inside `{ }`.

## Writing The Solution

Check these before you submit:

- Is B's discount `p * y / 100` with whole-number division?
- Is the condition `priceB < priceA`, strictly less?
- Does the `else` print `A` and `priceA`, which also covers the tie?
- Are both prints of each choice inside the braces?
- Is the letter a capital `A` or `B`, and the price on its own line?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `1200 200 15`.

[[visual:coupon-dry-run]]

| Step | p | x | y | price_a | price_b |
|---|---|---|---|---|---|
| read | 1200 | 200 | 15 | – | – |
| price-a | 1200 | 200 | 15 | 1000 | – |
| price-b | 1200 | 200 | 15 | 1000 | 1020 |

`1020 < 1000` is false, so the `else` block runs. It prints `A`, then `1000`.

**What is the time complexity?** O(1): 2 subtractions, one multiplication, one division and one comparison. The brute force is O(p) because of its counting loop.

**What is the space complexity?** O(1): 5 small `int` boxes.

**Interesting observations.**

- For a fixed `x` and `y`, B wins once the price is big enough. A flat discount stays the same, but a percent grows with the price. For `x = 200` and `y = 15`, B starts to win at a price of 1340 rupees and above.
- A tie rule always lives in the operator. `<` gives ties to the `else` side, and `<=` gives them to the `if` side.
- The answer has 2 parts, a name and a value. Keeping both prices in variables first makes the printing simple.

**Common mistakes.**

- Comparing the discounts but printing the wrong price, like `x` instead of `p - x`.
- Using `<=`, which sends a tie to B.
- Rounding B's discount to the nearest rupee instead of down.
- Printing both lines on one line, like `A 1000`.

> **Note:** For a "choose the better one" problem, test 3 inputs: one where the first wins, one where the second wins, and an exact tie. The samples give the first 2, so the tie is your job.

**Related problems.** `product-sign-check` picks 1 of 3 words with an `if` inside an `else`. `point-quadrant` puts an `if` inside both blocks of another `if`.

**Interview follow-up.** What if Farah could use both coupons, A first and then B on the new price? The final price would be `(p - x) - (p - x) * y / 100`. Is the order important? Yes: B after A takes a percent of a smaller number. Try `1200 200 15` both ways and compare.

**To pick the cheaper of 2 offers, work out both prices first, then use strict `<` so that a tie falls into the `else`.**
