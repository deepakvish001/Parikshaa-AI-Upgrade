## Problem

**Work out how much money the agency has really kept for each bill, and list the bills where the software believes something else.**

## Understand The Problem

`'PAID'` was true at one moment. After it a cheque can bounce or a refund can go out. The bank has written all of it down, but as separate lines that point to each other, and all amounts are positive.

> **Note:** A sign that is missing in the data is a rule that somebody has to tell you. Ask before you add.

## Coming Up With The Solution

Say 90300 come in, the bill is cancelled, 90300 are refunded, and the customer's account is closed, so the refund returns. **Why this example?** The last line is a reversal, yet the agency **has** the money again. Who takes every reversal as minus arrives at -90300.

**A reversal undoes the line it points to.** So we need no sign for it at all: throw away both, the reversal and its line. What is left are credits and refunds that stand.

## Writing The Solution

`NOT EXISTS` drops the lines that were taken back. A refund finds its bill through its credit. Each line is counted once with its sign, so 2 refunds of 1 credit do no harm. The `LEFT JOIN` keeps bills without any bank line.

[[code-tabs]]

## Testing / Reflection

In the sample B-402 should have 185000 and has 0; B-404 should have 0 and has 40300, which the agency must send back.

**Time complexity:** `O((B + S) log S)` for `B` bills and `S` statement lines, with an index on `back_to`.

**Common mistakes:** a minus for every reversal, a join that repeats a credit, and an inner join that loses the paid bills without money.
