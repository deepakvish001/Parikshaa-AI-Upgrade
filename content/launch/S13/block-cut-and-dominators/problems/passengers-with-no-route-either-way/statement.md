A one-way metro is drawn on a wall. At first it has two stations and one track: `1 → 2`. Every later station is added on the **right side** of the drawing.

The **right edge** is the route from `1` to `2` on the far right. At first it is `1, 2`. In step `i` (`i = 1, 2, ..., n`) the new station `i + 2` opens with two tracks, `a_i → i + 2` and `i + 2 → b_i`. Here `a_i` and `b_i` are on the right edge at that time, and `a_i` comes before `b_i` on it. The new station lies to the right of everything, so the right edge now goes along `a_i, i + 2, b_i`. Stations that were between `a_i` and `b_i` leave the right edge forever, but they and their tracks stay open.

The new station `i + 2` has `w_i` passengers a day. Stations `1` and `2` have none. Two stations are **unrelated** if no route goes from one to the other in either direction.

**For each new station, find the total passengers of all stations that are unrelated to it in the final metro.**

Write the function `unrelatedPassengers(n, steps)` (in Python and C: `unrelated_passengers`) that returns the `n` totals.
