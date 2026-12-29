A crane rental company is moving its paper register into your system. Some machines are from the 1930s and stand at the gate as show pieces; others came last month. The clerk wrote every date as day, month, year, and mostly with **two digits** for the year: `14/08/98`. After your first import a crane bought in 1962 was "bought in 2062", and the insurer called.

Two facts about the paper are sure:

- No machine was bought after `today`, the day of the import. So `bought` is the **latest** date with these two digits that is not after `today`.
- No insurance ended before the machine was bought. So `insured_until` is the **earliest** date with these two digits that is not before `bought`.

A year written with four digits is meant as it stands.

**Write `read_register(today, machines)`.** `today` is a text like `2026-12-29`. Each machine is a dict: `id`, `bought` and `insured_until`, which is `None` for a machine that never had insurance. Return a list in the same order, one dict for each machine: `id`, `bought` and `insured_until` as `YYYY-MM-DD` (or `None`), and `insured`: `True` if the insurance is still good on `today`. Its last day is still a good day.
