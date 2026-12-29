**Find the least money needed to drive from city `1` to city `n`.** If it cannot be reached, the answer is `-1`.

- The tank holds `cap` litres and is **empty at the start**.
- There are `m` two-way roads. A road uses `len` litres, and can be taken only with at least `len` litres.
- Every city has a pump with its own price per litre. A pump does **only one thing: it fills the tank completely**. With `f` litres left you pay `price × (cap − f)` and leave with `cap` litres.
- You may also buy nothing, and may visit a city any number of times.
- Fuel left over at the end is wasted.

Write `fullTankTrip(n, cap, price, roads)` (in Python and C: `full_tank_trip`). `price[i]` is the price in city `i`, and each road is `(u, v, len)`.
