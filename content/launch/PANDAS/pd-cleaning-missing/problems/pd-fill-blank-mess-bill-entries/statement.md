The mess makes a bill sheet. Each row is one student, with two numbers: `plates` taken and the `rate` of one plate. Some boxes were left blank, which pandas shows as `NaN`.

The warden's rules:

- A blank `plates` means the student took **0** plates.
- A blank `rate` means the **usual rate** of that sheet, the number `usual`.
- A written `0` is not blank. A rate of `0` means a free meal.

**Write `fill_bill(df, usual)`. `df` is a DataFrame with the columns `plates` and `rate`. Return a list with the bill (`plates × rate`) of every row, in the same order, as whole numbers.**
