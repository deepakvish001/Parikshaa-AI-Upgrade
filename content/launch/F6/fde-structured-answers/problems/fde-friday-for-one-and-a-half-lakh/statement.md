Turn a customer's words for a date and a budget into values. What cannot be read for sure becomes `None`.

A travel desk let its model work out "3 March" and "1.5 lakh", and a trip for last March was booked. Now the model only **copies** the words, and your code reads them.

**Write `read_words(when, budget, sent_on)`.** `when` and `budget` are the customer's words, or `None`. `sent_on` is the day of the message, like `"2026-12-29"`.

**Return `{"date": ..., "paise": ...}`**: the date as `YYYY-MM-DD` and the budget in whole paise, each `None` if its words have none of the forms below. Small and capital letters are the same, and spaces around the words do not count.

**Dates.** A comma counts as a space, and a run of spaces as one.

- `today`, `tomorrow`.
- A weekday alone, by its full name or first three letters: the first such day **after** `sent_on`, never the same day.
- Day and month in either order: `3 March`, `Mar 3rd`. The month is its full name or first three letters. The day has one or two digits; `st`, `nd`, `rd` or `th` may follow directly.
- Numbers with `/` or `-`, the **day** always first: `3/4` is 3 April.
- The last two forms can end with a year of four digits: `3 March 2027`, `3/4/2027`. Without a year, take the first such date **on or after** `sent_on`.
- `2027-03-04`: year, month, day.

A date that does not exist, such as 31 June, gives `None`.

**Money.** These parts in this order, with or without spaces between them:

1. perhaps `₹`, `Rs`, `Rs.` or `INR`;
2. a number: digits, perhaps with single commas between them, which mean nothing (`1,20,000` is `120,000`), and perhaps a point with one or two digits;
3. perhaps `k`, `thousand` (both 1,000), `lakh`, `lac` (both 100,000) or `crore` (10,000,000);
4. perhaps `/-`.

1 rupee is 100 paise.

None of these forms: `next friday`, `12/01/27`, `40-50k`, `around 2 lakh`.
