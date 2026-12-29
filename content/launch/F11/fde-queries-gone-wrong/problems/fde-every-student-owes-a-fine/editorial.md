## Problem

**Mark each student as `'dues'` or `'clear'`, whatever strange rows the table of fines contains.**

## Understand The Problem

"Nobody touched the query" is a clue. If the same query gives another answer, there is a new kind of row. On Saturday a visitor without a card tore a magazine, and his fine has NULL in `MEM_NO`.

`NOT IN` with a list means: different from the first, **and** from the second, and so on. "Different from NULL" is not true and not false. So the whole test can never be true again, and every student falls into `ELSE`.

> **Note:** In a `WHERE` this mistake gives an empty list, and someone notices. In a `CASE` it gives a full list with a wrong word in it. That looks like an answer.

## Coming Up With The Solution

**Why this example?** Sample 1 has 1 unpaid fine of a student, 1 paid fine and the fine of the visitor. Take fine 83 out and the old query is right again. That is your proof for the principal.

For 2 years visitors paid at once, and a paid fine never reached the list. The fault slept until the first visitor who did not pay.

Now ask the other way round: **is there** an unpaid fine with this number? NULL equals no number, so the visitor's fine belongs to nobody. `ELSE` then holds the harmless answer.

## Writing The Solution

The first tab asks with `EXISTS`, the second mends the list, the third counts.

[[code-tabs]]

## Testing / Reflection

Try a student with 2 unpaid fines (still 1 row), and 1 old unpaid fine before a paid one.

**Time complexity:** about `O(M log F)` for `M` students and `F` fines with an index on `MEM_NO`, and `O(M · F)` without one.

**Send the college the right list first, and the explanation after it.** They have an exam on Thursday.
