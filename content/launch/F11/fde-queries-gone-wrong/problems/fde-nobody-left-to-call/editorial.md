## Problem

**List every overdue loan, also those that nobody was reminded of, and count only the reminders that count.**

## Understand The Problem

"Every loan on the list has a reminder" is not good news about the library. It is a fact about the query: it shows **only** loans with a good reminder.

The author wrote `LEFT JOIN`, so he wanted to keep the others. After it, loan 501 has NULL in every column of `r`. Then `WHERE` asks `r.res_cd = 'D'`, NULL is not `'D'`, and the row is gone. The people the list was made for are the ones it hides.

> **Note:** If a list proves that all is well, ask who can be missing from it. A name from outside, here M-88, tests it better than any row inside.

## Coming Up With The Solution

**Why this example?** In sample 1, loan 501 has no reminder, loan 502 has a failed one between 2 good ones, and loan 503 was renewed.

Read each condition and ask what it is about:

- out, and due before today: about the **loan**, so `WHERE`;
- delivered, and sent after the due day: about the **reminder**, so `ON`.

`COUNT(r.rmd_no)` gives 0 and `MAX` gives NULL for a loan where nothing joined.

The common half repair is `OR r.rmd_no IS NULL`. It brings back loan 501. But a loan with 1 failed reminder does have a partner, so it is not NULL, and not `'D'` either. That reader was never reached and is still hidden.

## Writing The Solution

[[code-tabs]]

## Testing / Reflection

Try a loan with only failed reminders, one with no answer yet, and one that came back.

**Time complexity:** `O(L + R log R)` for `L` loans and `R` reminders.

**Before Saturday, give Sadhana the loans with 0 reminders first.** They are at the heart of her question.
