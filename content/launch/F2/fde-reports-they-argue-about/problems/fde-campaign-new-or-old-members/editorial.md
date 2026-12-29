## Problem

**Group people by the month of their first payment ever, and show how many still paid 1, 2 and 3 months later.**

## Understand The Problem

The quarrel is not about SQL. It is about the word "new". The agency counts numbers, the owner counts faces. A phone number is the nearest thing to a face that this table has, once spaces, hyphens and the country code are gone.

> **Note:** Before any table of groups, ask: what is one customer, and which column proves it? The primary key of their software is often not the answer.

## Coming Up With The Solution

**Why this example?** Sample 2 is the May offer in small. Of 4 new numbers, 1 is an old member with a new number, 1 has no phone, and 2 are truly new. One of those had a free pass in April, which must not pull that person into April.

The steps:

1. Keep real payments with a phone, and clean the phone.
2. Find the first month of each person.
3. Measure the distance of each payment from it in months. With year × 12 + month, December 2025 to January 2026 is 1.
4. Count distinct people at each distance.

The last trap is in the corner of the table. June's people have no July yet. A 0 there tells the owner that everybody left.

## Writing The Solution

`COUNT(DISTINCT CASE ...)` counts a person once, even with 3 receipts in a month.

[[code-tabs]]

## Testing / Reflection

Test a start in November, 2 payments in one month and a person with 3 numbers. **Time complexity:** `O(R log R)` for `R` receipts.
