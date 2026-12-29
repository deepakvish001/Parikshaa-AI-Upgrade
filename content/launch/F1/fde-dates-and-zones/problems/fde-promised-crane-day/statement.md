A crane rental company promises: "We deliver within so many working days." Your page counted plain days, and in Dubai a customer waited at an empty site on a Sunday. The office sends you what it uses itself: the weekend of the site, one holiday list for all three countries, and the hour until which an order still counts for the day.

- A **working day** is a day that is neither in the site's `weekend` nor a holiday there. A holiday counts for this site if its `site` is this site or `"all"`.
- **Day 0** is the day of the order, if that is a working day and the order came at or before `cutoff`. Otherwise day 0 is the next working day.
- The crane is promised for the working day that comes `days` working days after day 0. With `days` equal to 0 that is day 0 itself.

**Write `promised_days(site, weekend, holidays, cutoff, orders)`.**

- `weekend` is a list of day names, from `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`, `Sun`.
- Each holiday is a dict: `on` (as `YYYY-MM-DD`) and `site`. It may fall on a weekend, and the list may name a day twice.
- `cutoff` is a time like `15:00`.
- Each order is a dict: `id`, `at` (like `2026-10-30 14:20`, on the site's own clock) and `days`.

Return the promised dates as `YYYY-MM-DD`, in the order of `orders`.
