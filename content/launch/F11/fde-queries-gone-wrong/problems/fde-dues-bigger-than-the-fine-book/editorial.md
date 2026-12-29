## Problem

**Add up charges, payments and waivers of each branch so that every rupee is counted once.**

## Understand The Problem

The River branch is right and Civil Lines is wrong. What is different? At Civil Lines people pay in parts.

A join gives 1 row for each **pair**. Fine 1 has 2 payments, so its row appears twice, and its 5000 and its waiver of 600 are added twice. With 2 payments and 3 waivers it is 6 rows: the charge counts 6 times, each payment 3 times, each waiver 2 times.

> **Note:** A sum after a join is safe only for the table that has 1 row in the result for each of its own rows. Look at the joined rows of 1 key before you add anything.

## Coming Up With The Solution

**Why this example?** Sample 1 has a fine in 2 parts, a payment that never came, and River, whose fine has 1 payment and 1 waiver. A test on River alone would pass.

`SUM(DISTINCT …)` is the usual plaster. It is worse than the fault, because it looks healed: 2 equal parts of 500 become 1.

The cure is the grain. Bring payments to 1 row for each fine, and waivers as well, each on its own. Now the joins cannot multiply, and there is exactly 1 row for each fine.

That row is also the only place where `due` can be worked out. "Never less than 0" is a rule about 1 fine. Subtract the totals of a branch, and a reader who paid too much pays the debt of his neighbour.

## Writing The Solution

The first tab shrinks each side and joins. The second stacks the 3 tables and needs no join.

[[code-tabs]]

## Testing / Reflection

`charged` must equal `SUM(chg_ps)` of `FN_CHG` alone. Compare the 2 numbers for every branch: Mr. Bhonsle did just that by hand.

**Time complexity:** `O(N log N)` for `N` rows of the 3 tables.

**Common mistakes:** only 1 of the 2 sides grouped, an inner join that loses unpaid fines, and `DISTINCT`.
