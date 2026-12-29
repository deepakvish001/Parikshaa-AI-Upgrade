## Problem

**Count the old books of each reader, and write only to those who have 3 or more of them.**

## Understand The Problem

The rule has 2 halves. "More than 30 days late" is a fact about **one book**. "3 or more" is a fact about **one reader**. The old query puts both into `HAVING`, where only groups exist.

There, `COUNT(*)` counts all 3 books that Mrs. D'Souza has at home. And `l.due_on` is 1 value for 3 books. SQLite takes it from the row that `MIN(l.due_on)` found, which is her oldest book. So 1 old book speaks for all 3.

> **Note:** Many databases refuse a plain column in `HAVING` with an error. SQLite does not, and MySQL can also be set to allow it. There the query runs for years, and a reader finds the mistake.

## Coming Up With The Solution

**Why this example?** In sample 1, M-207 is Mrs. D'Souza: 3 books out, 1 of them old. M-315 has 3 old ones, and the old query is right about her. That is why nobody saw it.

Move the condition on the book to `WHERE`. Now the young books are gone **before** the counting, and both `old_books` and `oldest_due` speak of old books only.

A tempting half repair is `MAX(due_on)` in `HAVING`: "even the newest book is old". Mrs. D'Souza is safe, but a reader with 3 old books escapes by borrowing 1 more.

## Writing The Solution

The first tab filters first. The second marks each loan with 1 or 0 and adds the marks.

[[code-tabs]]

## Testing / Reflection

Try exactly 30 days, a run in March, and a reader with old and new books.

**Time complexity:** `O(N log N)` for `N` loans.

**Ask how many letters went out last month**: those readers should hear from the library too.
