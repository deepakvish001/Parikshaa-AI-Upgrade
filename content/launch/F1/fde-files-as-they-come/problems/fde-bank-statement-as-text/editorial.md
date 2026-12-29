## Problem

**Put the lines of a printed statement together into one record for each entry.**

```text
Input
1
{"text": "Account 4471, Dairy Cooperative\nDate        Particulars              Amount\n02/11/2026  MILK SALE CITY DEPOT     18,400.00 CR\n            UTR 88123\n03/11/2026  FEED BILL                 7,250.50 DR\n"}

Output
[{"amount": "18,400.00 CR", "date": "02/11/2026", "text": "MILK SALE CITY DEPOT UTR 88123"}, {"amount": "7,250.50 DR", "date": "03/11/2026", "text": "FEED BILL"}]
```

The account line and the column line come before any entry. Lines 3 and 5 have a date and an amount, so each begins an entry. Line 4 has neither, so it goes on with the entry of line 3.

## Understand The Problem

- One sign is not enough to begin an entry: particulars hold dates and amounts too.
- A page line stands inside an entry by chance. It takes nothing away from it.
- After the end line nothing counts, even if it looks like an entry.

> **Note:** Such a text often comes out of a PDF. Ask the bank for a data file first; many have one and do not say so.

## Coming Up With The Solution

### Example 1: an entry cut by a page

The lines are `04/11/2026 RENT 900.00 DR`, `Page 1 of 2`, `SHOP 2`. The first opens an entry with the text `RENT`. The page line is skipped and the entry stays open. `SHOP 2` is added, and the text is `RENT SHOP 2`.

**Why this example?** It shows that a skipped line must not change what is open.

### Brute force

Clean the list of lines first, mark all places where an entry begins, and join what lies between two places. This is just as right; it keeps every line in memory and goes over them four times.

### Optimal

Bring each line to words with one space between them. Stop at `***`. Skip blank, page and column lines. If date and amount are both there, open a new entry. Otherwise add the line to the last entry, if there is one.

## Writing The Solution

Read the input, call `read_statement`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Beginning an entry at each date. Then `28/10/2026 AND LATER` becomes an entry without money, and the entry above has lost its end.

**Be strict about what begins a record, and let everything else belong to the one before.**
