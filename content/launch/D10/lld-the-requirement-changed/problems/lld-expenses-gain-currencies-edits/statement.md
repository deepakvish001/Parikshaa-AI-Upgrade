**Extend the working `ExpenseBook` so that it takes foreign money and lets old expenses be corrected**, and write its table of rates, `RateTable`. The code in your editor already splits expenses in rupees.

What works today and must stay:

- `ExpenseBook(people, rates)`: `people` is the list of names.
- Each expense is shared equally in whole rupees. The rupees left over go one each to the first names of `sharers`, in the order given.
- A person's balance is all that he paid minus all his shares.

What is new:

- The interface `Rates` is given. `rateOn(currency, day)` returns the rupees for one unit on that day, or `0` when no rate is known.
- `RateTable()` is a `Rates`. `setRate(currency, day, rate)` sets the rate from `day` on, until the next day that has a rate of its own. The same day again replaces the rate. For `inr` the answer is always `1`.
- `add(id, day, payer, amount, currency, sharers)` returns `false` when the id was ever used, also by a removed expense, or when the rate on `day` is `0`.
- `edit(id, day, amount, sharers)` gives an expense a new day, amount and sharers. Payer and currency stay. It returns `false` when there is no such expense, it is removed, or the rate on the new day is `0`.
- `remove(id)` returns `false` when there is no such expense or it is already removed.
- `balances(day)` returns the balances in the order of `people`, counting the expenses whose day is `day` or earlier. An expense is worth its amount times the rate of **its own day**, as `rates` answers now: a rate that is corrected later counts at once.
- `history(id)` returns every amount the expense has had, oldest first, with a `0` at the end when it was removed. For an unknown id the list is empty.

A refused call changes nothing. The program reverses its own list of sharers after each call. It also has its own `Rates`, `FeeRates`.

In Python the methods are `rate_on` and `set_rate`.
