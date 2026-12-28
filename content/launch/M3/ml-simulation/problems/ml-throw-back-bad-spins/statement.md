A game designer has a plain spinner: it stops anywhere from $a$ to $b$, every place equally likely. She wants some places to come up more often than others. How often is given by a **weight curve**, a polynomial that is never negative on this range:

$$w(x) = c_0 + c_1 x + c_2 x^2 + \dots$$

A place with twice the weight should come up twice as often. The curve is not scaled: the area under it need not be 1.

She puts a flat **lid** over the curve, at height $L$. Every spin gets two random numbers, $u$ and $v$, both from 0 to 1. The first gives the place, the second a height under the lid:

$$x = a + (b - a) \cdot u, \qquad h = L \cdot v$$

If $h < w(x)$, the spin is **kept**. If not, it is thrown back.

**Write `keep_spins(coef, a, b, lid, u, v)`.** `coef` is a 1-D array with $c_0$ first; `u` and `v` are 1-D arrays of one length $n$. Return three things:

- `kept`: a 1-D array of the kept places $x$, in the order of the spins;
- `rate`: the kept spins divided by all $n$ spins;
- `total`: the area under the weight curve as these spins guess it. The box under the lid has area $L \cdot (b - a)$, and the part of it under the curve is guessed by `rate`.

A lid that is too low spoils the game. If $w(x) > L$ at the place of **any** spin, kept or not, return `None` instead. Do not change the inputs.

The program around your function reads the cases and prints the results.
