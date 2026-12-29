A builder rents cranes by paper slips. When a job goes on longer, the yard writes a new slip, and often it begins before the old one ends. "We have paid the same days twice," says the builder, "and after four weeks you owe us the long rate!" You get all slips and shall settle them.

A **slip** is a dict: `crane`, `from`, `to` and `paid` (in paise). Both days are rented days, so a slip from 3 June to 3 June is one day. `to` is `None` while the crane is still out: count it until `as_of`, that day included.

**Hires.** Slips of one crane that share a day, or follow each other **without a free day between them**, belong to one hire. (3 to 6 June and 7 to 9 June are one hire. With a slip from 8 June there would be two.)

**Paid days.** `breakdowns` is a list of dicts `crane`, `from` and `to`, both days included. A day of a hire on which the crane was broken costs nothing. Breakdowns may overlap each other, reach out of a hire, or lie between hires.

**Price.** `rates[crane]` has `day` and `long_day`. If a hire is `long` days or more, **broken days counted too**, each of its paid days costs `long_day`; otherwise each costs `day`.

**Write `settle_hires(slips, breakdowns, rates, long, as_of)`.** Return a list with one dict for each crane that has a slip, sorted by `crane`:

- `crane`;
- `hires`: in order of time, dicts with `from`, `to`, `paid_days` and `paise`;
- `back`: what was paid on all slips of this crane minus what its hires cost. It is below zero if the builder still owes money.
