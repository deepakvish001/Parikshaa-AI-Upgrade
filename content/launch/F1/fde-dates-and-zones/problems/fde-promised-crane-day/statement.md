Find the promised delivery date of each order, counting only the working days of its site.

A crane rental company promises delivery within so many working days. Its page counted plain days, and a customer in Dubai waited at an empty site on a Sunday.

**Write `promised_days(site, weekend, holidays, cutoff, orders)`.**

- `weekend`: a list of day names, from `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`, `Sun`.
- `holidays`: dicts `on` (as `YYYY-MM-DD`) and `site`. One may fall on a weekend, and the list may name a day twice.
- `cutoff`: a time like `15:00`.
- `orders`: dicts `id`, `at` (like `2026-10-30 14:20`, on the site's own clock) and `days`.

Rules:

1. A **working day** is not in `weekend` and not a holiday here. A holiday counts here if its `site` is this site or `"all"`.
2. **Day 0** is the day of the order, if that is a working day and the order came at or before `cutoff`. Otherwise it is the next working day.
3. The crane is promised for the working day that comes `days` working days after day 0. With `days` equal to 0 that is day 0 itself.

**Return the promised dates as `YYYY-MM-DD`, in the order of `orders`.**
