## Problem

**List every attendance code that is really in use, with its count and its first and last day.**

## Understand The Problem

The clerk knows the codes of today. The table has the codes of 20 years. This small list turns "what do your codes mean?" into "what was `X`, which you used from 2007 to 2009?", a question that somebody can answer.

- Rows with no code are news as well, so NULL stays in the list.
- `P` and `p` stay apart. Whether they mean the same is for the depot to say, not for us to guess.

> **Note:** The dates are text in the order day, month, year. Text is compared from the left, so `MIN` would look at the day of the month first.

## Coming Up With The Solution

**Why this example?** Sample 1 stays inside one month, and there even a wrong query looks right. Sample 2 crosses years: as text `02-01-2026` comes before `30-12-2025`, but in the calendar it comes after.

So turn each date first. `SUBSTR` cuts the year, the month and the day, and `||` joins them as `YYYY-MM-DD`. In this order, the smallest text is the earliest day. `MIN` and `MAX` then do their work.

A NULL date stays NULL through `SUBSTR` and `||`, and `MIN` and `MAX` skip it. `COUNT(*)` still counts the row.

> **Note:** Do not filter out the rows with no date. A code seen only on such rows would vanish from your list.

## Writing The Solution

The first tab turns the text. The second makes a number such as 20090228 and compares numbers.

[[code-tabs]]

## Testing / Reflection

Try a code with no dates at all, a new year, 29 February, and codes with equal counts.

**Time complexity:** `O(n)` to turn the dates of `n` rows, and `O(n log n)` to group them by code.

**Take this list to the first meeting: it asks better questions than you can.**
