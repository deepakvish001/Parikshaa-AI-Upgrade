Write the interface `MessPlan` for `n` hostel mess students, where a meal costs `rate` rupees.

- `int meals()` has no body.
- `default int bill(int rate)` charges for every meal, but never for fewer than `10` meals.
- `static int total(MessPlan[] plans, int rate)` returns the sum of the bills of all the plans.

The classes are written. `Regular` uses your `bill`. `Scholar` has its own `bill`: half of `meals * rate`, rounded down, with no minimum. The program prints each bill and then `MessPlan.total(plans, rate)`.
