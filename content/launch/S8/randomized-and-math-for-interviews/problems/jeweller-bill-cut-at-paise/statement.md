A jeweller's billing program gets the **weight** of the metal and the **rate** for one gram as text. Both can have a decimal point and hundreds of digits, because the test data of the software company is very strict.

The bill is `weight × rate`, **cut** to two digits after the point. Extra digits are dropped, never rounded up.

**Compute the exact bill.**

Write the function `billAmount(weight, rate)` (in Python and C: `bill_amount`) that returns it as text.
