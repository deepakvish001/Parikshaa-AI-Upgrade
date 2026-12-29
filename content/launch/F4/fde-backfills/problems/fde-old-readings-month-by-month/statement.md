**Write `cut(first, last, days)`**: cut the period from `first` to `last`, both included, into requests that an archive accepts.

An electricity board's officer wants old meter readings **from** one day **to** another in the new system, both days included. The archive does not give so much at once.

A request is `[from, to]`:

- `from` is included and `to` is **not**, so `["2025-04-03", "2025-04-05"]` brings 3 and 4 April.
- It holds at most `days` days.
- All its days lie in the same month.

Together the requests bring every day of the period, and no day twice. Start from `first`, and make each request as long as these rules and the period allow. The next one begins where the last one ended.

**Return the list of requests**, oldest first. If `last` is before `first`, return an empty list. Dates are texts such as `"2025-04-03"`, in and out.
