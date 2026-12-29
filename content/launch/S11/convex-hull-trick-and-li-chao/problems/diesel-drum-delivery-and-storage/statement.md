A fleet burns `need[i]` litres of diesel on day `i`, for `n` days.

On any day you may call the tanker. A call on day `i` costs `fee[i]` rupees for the visit, plus `price[i]` rupees per litre bought. You may buy any amount, and the tank never gets full. Diesel can be used the same day or later. Keeping one litre in the tank over the night after day `i` costs `keep[i]` rupees.

The tank is empty before day 1, and every day's need must be met. You may call the tanker on a day with no need.

**Find the smallest total money for fees, diesel and storage.**

Write the function `dieselBill(n, need, price, fee, keep)` (in Python and C: `diesel_bill`) that returns it.
