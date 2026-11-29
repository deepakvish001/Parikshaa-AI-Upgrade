## Problem

**An order is `x` rupees (1 ≤ x ≤ 10^5). If `x` is 499 or more, print `FREE` and then `x`. Otherwise print `FEE 40` and then `x + 40`.**

```text
Input:  350
Output: FEE 40
        390
```

This time each block does **2 things**, not one. That brings in the topic of blocks and braces: which lines belong to the `if`, which belong to the `else`, and which run every time. It also has the same boundary question as before: is 499 itself free?

## Understand The Problem

**Input.** One line with 1 whole number `x`. The starter has already read it into an `int`.

- Can `x` be exactly 499? **Yes**, and delivery is **free** then.
- Can `x` be very small, like 1? **Yes.** The total is then 1 + 40 = 41.
- How big can the total get? At most 10^5, for a big free order. A paid order is at most 498 + 40 = 538. Everything fits in `int`.

**Output.** Exactly 2 lines. The first line is a label, `FREE` or `FEE 40`. The second line is the amount Pooja Saini collects.

**Process.** Compare `x` with 499. Big orders pay `x`. Small orders pay `x + 40`. The label tells the customer why.

> **Note:** The decision is made on the order amount `x`, not on the total. An order of 459 becomes 499 after the fee, but it was still a small order, so it pays the fee. Decide first, then compute.

## Coming Up With The Solution

Let us take a few phone orders by hand.

**Example 1:** `350` → `FEE 40`, `390`

Why this example? It is the first sample, a small order. It shows the `else` block, where both the label and the fee change.

**Example 2:** `1200` → `FREE`, `1200`

Why this example? It is the second sample, a big order. The `if` block runs, and the amount stays as it is.

**Example 3:** `499` → `FREE`, `499`

Why this example? This is the boundary. "499 or more" includes 499, so this order is free. `x > 499` would wrongly charge it 40 rupees.

**Example 4:** `498` → `FEE 40`, `538`

Why this example? It is 1 rupee below the limit, the last order that pays. A customer would do better to add a 1-rupee sweet and save 39 rupees, but our program only follows the rule.

**Observations.**

- There are exactly 2 kinds of orders, so one `if-else` is enough.
- Each kind has 2 facts: a label and an amount. Both must change together. If the label says `FREE` but the amount has 40 added, the output is wrong.
- So in each block, the label and the amount sit side by side, inside one pair of braces.

### Brute force

Think of the fee as a number that starts at 40, and becomes 0 when the order is big enough. Then look up the label for that fee.

```text
READ x
fee ← 40
IF x >= 499:
    fee ← 0
label ← "FREE" if fee is 0, "FEE 40" if fee is 40
PRINT label
PRINT x + fee
```

This is correct, and it is the "default, changed only sometimes" shape from the lesson. It needs a lookup to turn a fee back into a label, which is one step more than we need here.

### Optimal

```text
READ x
IF x >= 499:
    label ← "FREE"
    total ← x
ELSE:
    label ← "FEE 40"
    total ← x + 40
PRINT label
PRINT total
```

For `350`, the test `350 >= 499` is false, so the `else` block sets `label` to `FEE 40` and `total` to 390. For `1200`, the test is true, so the `if` block sets `FREE` and 1200. The 2 prints at the end run once, whichever block ran.

The C and JavaScript code print inside the blocks instead of saving to variables. Then each block has 2 print lines, and the braces matter even more.

**A wrong turn.** Leave out the braces of the `else`, because "it is only short":

```c
} else
    printf("FEE 40\n");
    printf("%d\n", x + 40);
```

The indentation says both lines belong to `else`. The compiler does not read indentation. Without braces, an `else` owns only the **one** statement right after it. The second `printf` is outside, so it runs every time. For a small order the output looks right. For `1200`, the program prints `FREE`, `1200`, and then a 3rd line, `1240`.

**Another wrong turn.** The fee in the wrong block: the `FREE` block prints `x + 40` and the `FEE 40` block prints `x`. The labels are right, but every customer pays the wrong amount.

**A third wrong turn.** `if (x > 499)`. It passes both samples, but charges 40 rupees on an order of exactly 499.

> **Note:** Put braces around every `if` and `else` block, even a block with one line. Then adding a second line later cannot break the program, and the code shows exactly what belongs where.

## Writing The Solution

Check these before you submit:

- Is my condition `x >= 499`, not `x > 499`?
- Does each block have its own pair of braces around both of its lines?
- Is the 40 added only in the `FEE 40` block?
- Is the label exactly `FREE` or `FEE 40`, with one space before `40`?
- Did I test 498, 499 and one big order?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `350`.

[[visual:delivery-dry-run]]

| Input x | `x >= 499` | Block that runs | Line 1 | Line 2 |
|---|---|---|---|---|
| 350 | false | else | FEE 40 | 390 |
| 499 | true | if | FREE | 499 |
| 498 | false | else | FEE 40 | 538 |
| 1200 | true | if | FREE | 1200 |

Look at the 2 middle rows. 1 rupee of difference in the order changes both lines of the output. That is why the boundary pair, 498 and 499, belongs in every test list.

**What is the time complexity?** O(1). One comparison, at most one addition, and 2 prints. The brute force does the same with one extra lookup.

**What is the space complexity?** O(1): one `int` for the order, one for the total, and one short label.

**Interesting observations.**

- The output has 2 lines but only one decision. Both lines come from the same block, so they always agree.
- If the shop raised the fee to 50, you would change 2 places: the label and the addition. Keeping the fee in one variable, as the brute force does, means one change.
- The paid amounts run from 41 to 538. The free amounts run from 499 to 100000. The 2 ranges overlap: both 499 and 538 can appear on line 2. Line 1 tells them apart.

**Common mistakes.**

- `>` instead of `>=`, which charges the fee on 499.
- Missing braces, so a line meant for one block runs every time.
- The fee added in the wrong block.
- `FEE40` with no space, or `Free` in small letters.
- Deciding on the total instead of the order, so 459 is wrongly called free.

> **Note:** When a block has 2 lines, test one input that goes into that block **and** one that does not. The missing-braces bug is only visible on the side that should not run the extra line.

**Related problems.** `bigger-of-two-if` uses the "guess, then change" shape that the brute force here also uses. `absolute-without-abs` changes a value inside an `if` block and prints after it.

**Interview follow-up.** What if orders of 999 or more also get a gift box, and the program must print a 3rd line `GIFT` for them? You would add a second, separate `if (x >= 999)` after the first `if-else`, that prints `GIFT`. Every order of 999 or more is also 499 or more, so it is already in the free block. The 2 decisions are independent, and each one needs its own test at its own boundary.

**When a block does more than one thing, give it braces, and keep everything that must change together inside the same block.**
