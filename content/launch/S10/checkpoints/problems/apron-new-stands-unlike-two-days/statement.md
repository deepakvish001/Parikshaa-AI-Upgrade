An air show has `n` aircraft and `n` parking stands, both numbered `1` to `n`. Every day each aircraft gets one stand, and no two aircraft share a stand.

Yesterday aircraft `i` stood on stand `y_i`. The day before it stood on stand `z_i`. To keep the oil stains from building up, **today no aircraft may use a stand it used on either of these two days**. The two stands of an aircraft may be the same one.

**Count the parking plans allowed today**, modulo `998244353`. Two plans are different if at least one aircraft gets a different stand.

Write the function `todayPlans(y, z)` (in Python and C: `today_plans`).
