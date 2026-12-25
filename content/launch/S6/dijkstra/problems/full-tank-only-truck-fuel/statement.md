Jaspal drives a truck from city `1` to city `n`. His tank holds `cap` litres, and he **starts with an empty tank**. There are `m` two-way roads, and driving a road uses `len` litres. He can take a road only if he has at least `len` litres.

Every city has a pump, with a price per litre in that city. By a strange new rule, a pump does **only one thing: it fills the tank completely**. So with `f` litres left he pays `price × (cap − f)` and leaves with `cap` litres. He may also buy nothing. He may visit a city any number of times.

**Find the least money needed to reach city `n`.** Fuel left over at the end is wasted. If he cannot reach it, the answer is `-1`.

Write the function `fullTankTrip(n, cap, price, roads)` (in Python and C: `full_tank_trip`). `price[i]` is the price in city `i`, and each road is `(u, v, len)`.
