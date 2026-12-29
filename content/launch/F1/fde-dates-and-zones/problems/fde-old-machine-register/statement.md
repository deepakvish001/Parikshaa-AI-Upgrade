Read dates written with **two digits** for the year, and find the right century for each one.

A crane rental company is moving its paper register into your system. Some machines are almost a hundred years old, others came last month. Dates are written as day, month, year: `14/08/98`.

**Write `read_register(today, machines)`.** `today` is the day of the import, a text like `2026-12-29`. Each machine is a dict: `id`, `bought` and `insured_until`, which is `None` for a machine that never had insurance.

- No machine was bought after `today`. So `bought` is the **latest** date with these two digits that is not after `today`.
- No insurance ended before the machine was bought. So `insured_until` is the **earliest** date with these two digits that is not before `bought`.
- A year written with four digits is meant as it stands.

**Return a list with one dict for each machine, in the same order:** `id`, `bought` and `insured_until` as `YYYY-MM-DD` (or `None`), and `insured`: `True` if the insurance is still good on `today`, its last day included.
