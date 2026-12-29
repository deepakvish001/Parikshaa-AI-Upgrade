## Problem

**Connect each line of the bank's file to a consumer, although the same number is written in many ways.**

## Understand The Problem

The file is not rubbish. It follows rules, they are only not the rules of the billing software. One phone call gave us all 5 of them. What we must not do is guess: a wrong match gives one customer's money to another.

> **Note:** Write down the rules as the clerk tells them, then turn each one into 1 step of the query.

## Coming Up With The Solution

**Bring both sides to 1 common form, then join with `=`.** Our form is the number without zeros in front, plus the letter: `4471D`.

Take `4010` and `410 d`. **Why this example?** If we remove all zeros, both become `41D`, and 3 consumers share 1 key. Only the zeros in front mean nothing, so `LTRIM(x, '0')` is right and `REPLACE` is wrong.

The letter has to stay. `GA/04471/D` and `GA/04471/C` are 2 connections, and a join on the number alone would show 1 payment twice.

## Writing The Solution

Each CTE does 1 step. A text such as `CASH DEPOSIT` also goes through the steps, but its key equals no consumer's key, so the `LEFT JOIN` gives NULLs. The second tab goes the other way: it checks the digits and rebuilds `GA/04471/D`.

[[code-tabs]]

## Testing / Reflection

In the sample 4 of 5 lines find their consumer; the old query found 1.

**Time complexity:** `O((C + L) log C)` for `C` consumers and `L` lines, with an index on the key.

**Common mistakes:** `LIKE '%4471D'`, which also takes 14471; an inner join, which hides the lines nobody could place. Those lines are the next question for the bank.
