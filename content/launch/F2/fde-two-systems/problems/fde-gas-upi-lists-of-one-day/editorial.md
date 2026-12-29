## Problem

**Compare 2 lists by their UPI reference and show only what is missing on a side or has another amount.**

## Understand The Problem

Every comparison of 2 systems has the same 3 answers: only in the first, only in the second, in both but different. An inner join sees just the last one. A left join from billing adds the first. The bank's extra rows need a look from the bank's side.

> **Note:** "Is the row missing?" and "is the amount missing?" are 2 different questions. Ask the first one of the key.

## Coming Up With The Solution

Say the clerk entered a payment but left the amount empty, and the bank has 90300. **Why this example?** Both systems know the reference, so the answer is `'amount differs'`. But `NULL <> 90300` is not true, it is unknown, and `WHERE` drops the row. The one payment that surely needs a look disappears from the list.

**So compare NULL-safely.** In SQLite `a IS NOT b` is true when the values differ, also when just one of them is NULL.

## Writing The Solution

The first tab uses a left join and adds the bank's own rows with `UNION ALL`. The second stacks both lists with a flag for the side, then groups by reference.

[[code-tabs]]

## Testing / Reflection

In the sample 4 references are in billing and 4 in the bank. 3 of them agree by key, 2 of those also by amount, so 3 rows remain in the report.

**Time complexity:** `O((R + B) log(R + B))` for `R` billing and `B` bank rows, with an index on each key.

**Common mistakes:** `<>` with an empty amount, looking from one side only, and looking only for money that is short. Before you send such a list, tell the owner how many rows agreed, too: that number makes her trust the rest.
