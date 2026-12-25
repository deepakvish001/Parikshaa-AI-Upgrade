A circular lane has `length` houses numbered `0` to `length − 1`. House `x` is next to `x + 1`, and house `length − 1` is next to house `0`.

A newspaper boy starts at house `start`. Every minute he steps to one of the two neighbouring houses, but the wind pushes him: he goes to `x + 1` (clockwise) with chance `p` percent and to `x − 1` with chance `100 − p` percent. A paper is delivered the first time he stands at a subscriber's house (at the start too). `m` houses subscribe.

**Find the expected number of minutes until all subscribers have their paper**, modulo `998244353`. A fraction `P/Q` is printed as `P · Q⁻¹ mod 998244353`.

Write the function `deliveryTime(length, start, p, houses)` (in Python and C: `delivery_time`), where `houses` lists the subscribers.
