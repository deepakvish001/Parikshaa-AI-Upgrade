A delivery company serves a colony whose map is a tree of `n` places. Place `1` is the store. Every other place `i` is joined to one earlier place `p_i` by a road of `w_i` metres, and a road can be ridden both ways.

In the evening exactly `k` orders arrive. Each order picks its place **independently and uniformly at random** from all `n` places. Several orders may pick the same place, and an order may pick the store.

The rider learns all `k` places, starts at the store, and visits every one of them in the order that makes the ride as short as possible. The ride ends at the last delivery. The rider does **not** come back.

**Find the expected length of this shortest ride, modulo `10^9 + 7`.** The expected value is a fraction `P / Q`. Print `P · Q^(-1)` modulo `10^9 + 7`, where `Q^(-1)` is the modular inverse of `Q`.

Write the function `eveningRide(n, k, parent, length)` (in Python and C: `evening_ride`) that returns this value.
