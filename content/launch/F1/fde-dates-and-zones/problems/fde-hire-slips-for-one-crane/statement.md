Join the rental slips of each crane into hires, price every hire, and find how much was paid too much.

A builder rents cranes by paper slips. A new slip often begins before the old one ends, so he paid some days twice. He also wants the long rate for long hires.

**Write `settle_hires(slips, breakdowns, rates, long, as_of)`.**

- `slips`: dicts `crane`, `from`, `to` and `paid` (in paise). Both days are rented: a slip from 3 June to 3 June is one day. `to` is `None` while the crane is still out: count it until `as_of`, that day included.
- `breakdowns`: dicts `crane`, `from` and `to`, both days included. They may overlap each other, reach out of a hire, or lie between hires.
- `rates[crane]`: `day` and `long_day`.

Rules:

1. Slips of one crane that share a day, or have **no free day between them**, are one hire: 3 to 6 June and 7 to 9 June are one, 3 to 6 June and 8 to 9 June are two.
2. A day of a hire on which the crane was broken is not paid.
3. If a hire is `long` days or more, **broken days counted too**, each paid day costs `long_day`, otherwise `day`.

**Return a list with one dict for each crane that has a slip, sorted by `crane`:**

- `crane`;
- `hires`: in order of time, dicts with `from`, `to`, `paid_days` and `paise`;
- `back`: what was paid on all its slips minus what its hires cost; below zero if the builder still owes money.
