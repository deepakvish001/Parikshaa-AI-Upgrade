On Diwali night, the girls of a school hostel in Jaipur make a big round rangoli in the courtyard and put `n` diyas on its edge, numbered from 1 to `n` clockwise. Diya `i` has brightness `b[i]`. After diya `n` comes diya 1 again, because the rangoli is a circle.

A photographer walks round the circle. From every diya `s` she takes one photo of an **arc**: `k` diyas in a row, starting at `s` and going clockwise. So the arc from diya `s` is diyas `s, s + 1, ..., s + k - 1`, where a number past `n` goes round to the start. She wants to know how bright each photo will be.

**For every start `s` from 1 to `n`, print the brightness of the brightest diya in the arc that starts at `s`.**

Write the function `arcMax(b, k)`. It returns a list of `n` values: entry `s` (0-based) is the brightest value in the arc that starts at diya `s + 1`. In Python and C the name is `arc_max`.
