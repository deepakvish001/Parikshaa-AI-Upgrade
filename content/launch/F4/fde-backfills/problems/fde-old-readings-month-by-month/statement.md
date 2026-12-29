An electricity board has kept its meter readings for years. The accounts officer writes: "Please bring everything **from** 27 January **to** 9 March into the new system." She means both days too.

The board's archive does not give so much at once. It has two rules for a request `[from, to]`:

- `from` is included and `to` is **not** included, so `["2025-04-03", "2025-04-05"]` brings 3 and 4 April. A request holds at most `days` days.
- The archive keeps one file for each month, so all days of one request must lie in the same month.

**Write `cut(first, last, days)`.** It returns the list of requests, oldest first, that together bring every day from `first` to `last`, both included, and no day twice. Make each request as long as the two rules and the period allow, starting from `first`: the next one begins where the last one ended.

Dates are texts such as `"2025-04-03"`, in and out. If `last` is before `first`, return an empty list.
