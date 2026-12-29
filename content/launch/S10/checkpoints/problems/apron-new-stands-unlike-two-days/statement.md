Count today's parking plans in which no aircraft uses a stand it used in the last two days.

- There are `n` aircraft and `n` stands, numbered `1` to `n`. Each aircraft gets one stand, no two share.
- Yesterday aircraft `i` was on `y_i`, the day before on `z_i`. These two may be the same stand.
- **Today aircraft `i` may use neither.**

**Count the allowed plans modulo `998244353`.** Plans differ if at least one aircraft gets a different stand.

Write the function `todayPlans(y, z)` (in Python and C: `today_plans`).
