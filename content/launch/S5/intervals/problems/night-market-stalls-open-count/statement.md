Every night the food street in Indore fills up with stalls: garadu, bhutte ka kees, kulfi, jalebi. Stall `i` is **open** from moment `l` until moment `r`: it is open at moment `l`, and it has closed at moment `r`. So at moment `p` the stall is open exactly when `l ≤ p < r`. Moments are counted in seconds from the start of the season.

Tanvi is making an app for visitors. A visitor picks a moment `p` and asks: **how many stalls are open at moment `p`?**

You get the `n` stalls and `q` moments. **For every moment, print the number of stalls that are open at that moment.** If no stall is open, print `0`.

A stall that closes at moment `50` is not open at moment `50`, even if another stall opens at moment `50`. Two stalls may have exactly the same times.

Write the function `stallsOpen(stalls, moments)` (in Python and C: `stalls_open`) that returns all the answers in the order of the moments. Checking every stall for every moment is too slow.
