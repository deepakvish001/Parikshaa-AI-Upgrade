## Problem

**A customer uses `g` GB of data in a month (0 ≤ g ≤ 10000). Plan `LITE` costs 199 for up to 10 GB, then 20 per extra GB. Plan `PLUS` costs 299 for up to 25 GB, then 15 per extra GB. Plan `MAX` costs 499 flat. Print the cheapest plan and its bill; a tie goes to the earlier plan.**

```text
Input:  12
Output: LITE 239
```

This is a revision problem for the whole decisions chapter. It needs a condition inside each bill (is there any extra data?), a fair way to compare 3 numbers, and a clear tie rule. Each piece is small. The danger is in mixing them up.

## Understand The Problem

**Input.** One whole number `g`. The starter has already read it into an `int`.

- Can `g` be 0? **Yes.** Then nobody pays extra, and the bills are 199, 299 and 499.
- Can `g` be exactly 10 or exactly 25? **Yes.** "Up to 10 GB" includes 10, so at `g = 10` the `LITE` bill is still 199.
- Can `g` be huge? It goes up to 10000. The `LITE` bill is then 199 + 9990 × 20 = 200,000. That fits easily in an `int`.

**Output.** One line: the plan name in capitals, a space, and the bill. For example `PLUS 374`.

**Process.** Work out all 3 bills. Find the smallest. If 2 bills are equal and smallest, print the plan that comes first in the list.

> **Note:** Only the GB **after** the free part are charged. With 12 GB on `LITE`, the first 10 are free and 2 are charged: 199 + 2 × 20 = 239, not 199 + 12 × 20.

## Coming Up With The Solution

Let us first work out a few bills by hand and see where each plan wins.

**Example 1:** `12` → `LITE 239`

Why this example? It is the first sample. `LITE` has used up its free part by 2 GB, so it costs 199 + 2 × 20 = 239. `PLUS` still covers 12 GB, so it costs 299. `MAX` is 499. The smallest is 239. This example also tests the free part: if you charge all 12 GB, `LITE` looks like 439, and you would wrongly pick `PLUS`.

**Example 2:** `30` → `PLUS 374`

Why this example? It is the second sample. `LITE` is now very costly: 199 + 20 × 20 = 599. `PLUS` charges 5 extra GB: 299 + 5 × 15 = 374. `MAX` is 499. So `PLUS` wins, even though 30 GB is more than its free 25 GB. A customer who picks "the plan whose free data covers me" would buy `MAX` and pay 125 rupees too much.

**Example 3:** `15` → `LITE 299`

Why this example? This is the tie. `LITE` costs 199 + 5 × 20 = 299, and `PLUS` costs 299 as well. Both are the lowest. The rule says the earlier plan wins, so we print `LITE 299`. Code that uses `<=` when it compares would print `PLUS 299`.

**Example 4:** `39` → `MAX 499`

Why this example? `PLUS` costs 299 + 14 × 15 = 509, which is now above 499. At `g = 38` it was 494, still below. So from 39 GB on, `MAX` always wins.

Here is a small table of all 3 bills. It shows how each bill grows.

| g | LITE | PLUS | MAX | Answer |
|---|---|---|---|---|
| 10 | 199 | 299 | 499 | LITE 199 |
| 15 | 299 | 299 | 499 | LITE 299 |
| 16 | 319 | 299 | 499 | PLUS 299 |
| 38 | 759 | 494 | 499 | PLUS 494 |
| 39 | 779 | 509 | 499 | MAX 499 |

**Observations.**

- Each bill has 2 shapes: below the free limit it is a fixed number, above it the fixed number plus a price for each extra GB. That is exactly one `if-else`, or one ternary.
- The charged GB are `g − 10` for `LITE` and `g − 25` for `PLUS`, and only when that number is positive.
- To choose, keep a "best so far". Start with `LITE`. Move to a later plan only when its bill is **strictly** lower. Then a tie never moves you, and the earlier plan stays.

### Brute force

Build each bill like an electricity meter that ticks once per GB. Start at the fixed price. For GB number 1, 2, 3, … up to `g`, add the price only if that GB is past the free part. Do this for each plan, then walk the plans in order and keep the first lowest.

```text
FOR each plan (name, fixed, free, price) in order LITE, PLUS, MAX:
    bill ← fixed
    FOR gb FROM 1 TO g:
        IF gb > free THEN bill ← bill + price
    IF best is empty OR bill < best THEN best ← (name, bill)
PRINT best
```

It is slow, about 3 × g steps, and it uses loops from a later chapter. But it never needs the formula `g − free`, so it is a good independent check of the formula.

### Optimal

```text
READ g
lite ← IF g > 10 THEN 199 + 20 × (g − 10) ELSE 199
plus ← IF g > 25 THEN 299 + 15 × (g − 25) ELSE 299
full ← 499
name ← "LITE", cost ← lite
IF plus < cost THEN name ← "PLUS", cost ← plus
IF full < cost THEN name ← "MAX",  cost ← full
PRINT name, cost
```

Notice that the 2 comparisons are plain `if` blocks, not an `else-if` ladder. Both must run: after `PLUS` takes the lead, `MAX` still gets its chance.

**A wrong turn: charging the free GB.** Writing `lite = 199 + 20 × g` when `g > 10` charges all the GB. For `12` the bill becomes 439 instead of 239, and the program prints `PLUS 299`. Always subtract the free part first.

**Another wrong turn: `<=` in the comparison.** It looks harmless, but on a tie it moves the best to the later plan. For `15` the program prints `PLUS 299`. The tie rule decides between `<` and `<=`, so read it before you choose.

**A third wrong turn: choosing by free data.** An `else-if` ladder like "`g ≤ 10` → `LITE`, `g ≤ 25` → `PLUS`, else `MAX`" sounds sensible, but it never looks at the money. For `12` it says `PLUS 299` while `LITE` is 239. For `30` it says `MAX 499` while `PLUS` is 374.

> **Note:** When you must choose the smallest of several values with a tie rule, a "best so far" with strict `<` keeps the first one, and `<=` keeps the last one. Decide which one the problem wants before you type.

## Writing The Solution

Check these before you submit:

- Is each bill a fixed price when `g` is at most the free limit?
- Do you charge only `g − 10` or `g − 25` GB above the limit?
- Do you start with `LITE` as the best?
- Do you use strict `<` for both later plans?
- Are the 2 comparisons separate `if` blocks, so both run?
- Does `15` print `LITE 299`, and `39` print `MAX 499`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `12`.

[[visual:data-plan-dry-run]]

| Step | g | lite | plus | name | cost |
|---|---|---|---|---|---|
| read | 12 | – | – | – | – |
| lite | 12 | 239 | – | – | – |
| plus | 12 | 239 | 299 | – | – |
| start | 12 | 239 | 299 | LITE | 239 |

`299 < 239` is false and `499 < 239` is false, so nothing changes, and `LITE 239` is printed.

**What is the time complexity?** O(1): 2 small formulas and 2 comparisons, for any `g`. The brute force is O(g), about 30,000 steps at most.

**What is the space complexity?** O(1): a few `int` boxes and one name.

**Interesting observations.**

- The answer changes only at 2 points: at `g = 16` it moves from `LITE` to `PLUS`, and at `g = 39` from `PLUS` to `MAX`. So the whole problem is really 3 ranges. But finding those points by hand is easy to get wrong, and computing the bills is safe.
- If a shop adds a 4th plan, the "best so far" code needs just one more `if`. A ladder of ranges would need all its cut points worked out again.

**Common mistakes.**

- Charging the free GB too.
- Using `<=`, so a tie goes to the later plan.
- Writing `else if` for the second comparison, so `MAX` is never checked after `PLUS` wins.
- Choosing a plan by its free data instead of by its bill.
- Printing only the name or only the bill.

> **Note:** Test the exact edges of every free limit: `g = 10` and `11` for `LITE`, `25` and `26` for `PLUS`, and the tie at `15`. Most bugs in bill problems live on these lines.

**Related problems.** `time-gap-minutes` also works out a value in 2 shapes before it decides. `hand-game-winner` picks a result from a small table of cases, again with a careful rule for the equal case.

**Interview follow-up.** What if a customer gives you the bill limit instead, say 400 rupees, and asks for the most data they can get? For each plan, find the largest `g` with bill ≤ 400: for `LITE` it is 10 + (400 − 199) / 20 = 20 GB, for `PLUS` 25 + (400 − 299) / 15 = 31 GB, and `MAX` is above budget. The same 2 shapes appear, just turned around.

**Charge only the GB past the free part, keep a best-so-far starting from the first plan, and switch only on a strictly lower bill so ties stay with the earlier plan.**
