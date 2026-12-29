Turn a printed bank statement into one record for each entry.

A dairy cooperative gets its statement only as text for a printer. Long particulars run over to the next lines, even over a page end.

```
Account 4471, Dairy Cooperative
Date        Particulars              Amount
02/11/2026  MILK SALE CITY DEPOT     18,400.00 CR
            BILLS OF
Page 1 of 2
Date        Particulars              Amount
            28/10/2026 AND LATER
03/11/2026  FEED BILL                 7,250.50 DR
*** END OF STATEMENT ***
Please keep this paper.
```

**Write `read_statement(text)`.** Ignore spaces at the ends of a line; several spaces in a row count as one.

1. An entry **begins** with a line that has both a date at the start (`02/11/2026`) and an amount at the end (`18,400.00 CR` or `7,250.50 DR`). What stands between them, perhaps nothing, begins its `text`.
2. Every other line, even with a date or an amount but not both, goes on with the entry above. Add its words to `text` after one space.
3. These lines belong to no entry and do **not** end one: a blank line, a line exactly like `Page 1 of 2` (any two numbers), and `Date Particulars Amount`.
4. Leave out the lines before the first entry. Leave out the first line that begins with `***` and all after it; without one, read to the end.

**Return a list of dicts with `date`, `text` and `amount`, in the order of the statement.** `date` and `amount` stay as printed, with one space before `CR` or `DR`. The first `text` above is `MILK SALE CITY DEPOT BILLS OF 28/10/2026 AND LATER`.
