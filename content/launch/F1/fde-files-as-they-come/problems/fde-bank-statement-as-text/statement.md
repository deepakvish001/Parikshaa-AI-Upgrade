The dairy cooperative's bank gives its account statement only as the text that would go to a printer. Long particulars run over to the next lines, and a page may end in the middle of an entry. The accountant wants one record for each entry.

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

**Write `read_statement(text)`.** Return a list of dicts with `date`, `text` and `amount`, in the order of the statement. Spaces at the ends of a line mean nothing, and several spaces in a row count as one.

- An entry **begins** with a line that has both: a date such as `02/11/2026` at the start, and an amount at the end, such as `18,400.00 CR` or `7,250.50 DR`. What stands between them is the first piece of its `text`; it may be missing.
- Every other line goes on with the entry above it, also if it starts with a date or ends with an amount, but not with both. Its words are added to `text` after one space.
- These lines belong to no entry, and they do **not** end one: a blank line, a line exactly like `Page 1 of 2` (with any two numbers), and the line `Date Particulars Amount`.
- Lines before the first entry are left out. The first line that begins with `***` ends the statement: it and all that follows are left out. If there is no such line, read to the end.

For the statement above the first entry has the text `MILK SALE CITY DEPOT BILLS OF 28/10/2026 AND LATER`. `date` and `amount` stay as printed, with one space before `CR` or `DR`.
