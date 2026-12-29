A scooter rides `n` km. There is a pump at every km mark `0, 1, ..., n - 1`, and the pump at km `t` sells petrol at `c[t]` rupees a litre. The scooter burns exactly 1 litre per km, its tank holds at most `k` litres, and it starts at km 0 **empty**.

At each pump you may buy any whole number of litres, without the tank ever holding more than `k`. You must never run dry between two pumps, and you must reach km `n`.

**Print the smallest total amount paid for petrol.**

Write the function `cheapestTrip(c, k)` (in Python and C: `cheapest_trip`), which returns that total.
