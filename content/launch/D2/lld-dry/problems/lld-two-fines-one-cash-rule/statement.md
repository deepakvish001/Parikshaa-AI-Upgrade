**Rewrite `LibraryDesk` and `MessDesk` and write `RoundUp`**, so that each desk can change its own fine, and both desks follow one cash rule.

Today both fines are the same sum: 3 days free, then 2 rupees for each later day. So somebody made one class, `LateFee`, for both. The rounding for cash, up to a multiple of 5, was typed into each desk. Now the library and the mess each want their own changes, and the warden wants to change the rounding for both at once.

The interface `CashRule` is given. `payable(amount)` returns the rupees that are asked for when a fine is `amount`.

- `RoundUp(step)` is a `CashRule`. It returns the smallest multiple of `step` that is not below `amount`. `setStep(step)` changes the step from now on.
- `LibraryDesk(cash)`:
  - `fine(days)`: the first 3 days are free, each later day costs the rate, which starts at 2. **A book more than 14 days late costs 50 more**, once.
  - `setRate(rate)` changes the library's rate and nothing at the mess.
- `MessDesk(cash)`:
  - `fine(days)`: the free days cost nothing, each later day costs 2 rupees. The free days start at 3. **The fine is never more than 60**, before the cash rule is asked.
  - `setFreeDays(days)` changes the free days of the mess and nothing at the library.

`days` is how many days late somebody is, and may be `0`. Every call of `fine` asks the cash rule exactly once, as its last step, also when the fine is `0`, and returns its answer.

The program around your classes hands both desks of a hostel a cash rule of its own, `Counter`. It passes the question on to your `RoundUp` and counts it. The program keeps several hostels at once, and one never changes another.

In Python the methods are `set_step`, `set_rate` and `set_free_days`.
