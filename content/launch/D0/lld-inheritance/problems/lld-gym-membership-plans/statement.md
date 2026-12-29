**Write the class `Plan` and its two children `StudentPlan` and `YearlyPlan`** for a gym. The children differ from `Plan` in the price only.

`Plan(name, monthlyFee)` has these methods:

- `monthlyFee()` returns the fee of the plan as it was last set, before any discount.
- `setMonthlyFee(fee)` changes the fee. Every later answer uses the new one.
- `price(months)` returns `monthlyFee` times `months`.
- `describe(months)` returns one text: the name, the months and the price for these months, with single spaces, such as `gold 3 1500`.

Both children are made with the same two values, a name and a monthly fee:

- `StudentPlan`: each month costs half of the monthly fee, rounded down.
- `YearlyPlan`: in every full 12 months, only 10 are paid. So 14 months cost 12 fees, and 11 months cost 11.

`describe` must show the price of the plan that is asked, whichever child it is.

The program around your classes has a third child of `Plan`, `TrialPlan`. It replaces `price` only, and uses your `monthlyFee()` and your `describe`.

In Python the methods are `monthly_fee` and `set_monthly_fee`.
