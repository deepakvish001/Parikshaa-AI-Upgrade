A long road runs beside the village canal. `n` tractors are parked on it. Tractor `i` stands at kilometre `x[i]`, takes a booking fee `fee[i]`, and then `rate[i]` rupees for **every hour it is out**.

`q` farmers want work done. Farmer `j` has a field at kilometre `p[j]` that needs `h[j]` hours of ploughing. A tractor drives one kilometre in one hour, and it bills the drive **to the field** at its own hourly rate, just like ploughing. The way back is free. So tractor `i` costs farmer `j`:

`fee[i] + rate[i] * (h[j] + |x[i] - p[j]|)`

Farmers do not affect each other.

**For each farmer, find the smallest cost over all tractors.**

Write the function `hireCosts(n, q, x, fee, rate, p, h)` (in Python and C: `hire_costs`) that returns the `q` costs.
