## Problem

**Give the sheet 1 line for every open branch and band, also when the number in it is 0.**

## Understand The Problem

Imran's 2 remarks solve half the case. "Every few weeks": it depends on the data. "Never in the same place": no branch is broken. A line is missing whenever a branch has **no** book in a band. For the library that is good news, and it breaks the sheet.

`GROUP BY` makes groups out of rows. Where no row falls into a group, there is no group with 0, there is no group.

> **Note:** A person reads a missing line as "nothing there". A program that pastes by position does not. Ask who, or what, reads your report.

## Coming Up With The Solution

**Why this example?** In sample 1 each branch has books in only 2 of the 4 bands, so half the lines are missing.

The books cannot tell you which lines exist. 2 other tables can: the branches and the bands. `CROSS JOIN` pairs each branch with each band, and that is the empty sheet. Then the counts are laid on it with `LEFT JOIN`, and `COALESCE` writes the zeros.

2 traps are left. `COUNT(*)` on the grid gives 1 for an empty line, since the line itself is a row. And `ret_on IS NULL` must be checked **before** the join: a band in which all books came back would otherwise lose its line again.

## Writing The Solution

The first tab counts first. The second joins the books to the grid.

[[code-tabs]]

## Testing / Reflection

Try a branch with no late book, a closed branch, and a band where all books came back. The number of lines must be open branches times bands: check it every time.

**Time complexity:** `O(N · K)` for `N` books and `K` bands, plus the grid.
