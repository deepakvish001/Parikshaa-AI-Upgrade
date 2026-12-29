The travel desk asked the model to turn "3 March" and "1.5 lakh" into a date and a number. It was right most of the time, and a trip for last March was booked. Now the model only **copies** the customer's words, and code works out the values. What the code cannot read for sure is asked, not guessed.

**Write `read_words(when, budget, sent_on)`.** `when` and `budget` are the customer's words, or `None`. `sent_on` is the day of the message, like `"2026-12-29"`. Return `{"date": ..., "paise": ...}`: the date as `YYYY-MM-DD` and the budget in whole paise, each `None` if its words do not have one of the forms below. Small and capital letters are the same, and spaces around the words do not count.

**Dates.** A comma counts as a space, and a run of spaces as one.

- `today`, `tomorrow`.
- A weekday by its full name or its first three letters, alone: the first such day **after** `sent_on`, so never the same day.
- Day and month in either order: `3 March`, `Mar 3rd`. The month is its full name or its first three letters. The day has one or two digits, and `st`, `nd`, `rd` or `th` may follow directly.
- Numbers with `/` or `-`: `3/4` is 3 April. The **day** always comes first, as people here write it.
- These two forms can end with a year of four digits: `3 March 2027`, `3/4/2027`. Without a year, take the first such date **on or after** `sent_on`.
- `2027-03-04`: year, month, day.

A date that does not exist, such as 31 June, gives `None`.

**Money.** In this order: perhaps `₹`, `Rs`, `Rs.` or `INR`; a number; perhaps `k`, `thousand` (both 1,000), `lakh`, `lac` (both 100,000) or `crore` (10,000,000); perhaps `/-`. Spaces may stand between them. The number has digits, perhaps with commas between them, which mean nothing (`1,20,000` is `120,000`), and perhaps a point with one or two digits. 1 rupee is 100 paise.

Anything else is not one of these forms: `next friday`, `12/01/27`, `40-50k`, `around 2 lakh`.
