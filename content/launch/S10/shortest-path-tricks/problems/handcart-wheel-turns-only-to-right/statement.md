**Find the fewest seconds for a handcart to get from junction `1` to junction `n`**, or `-1` if it cannot be reached. Roads can be used in both directions.

The cart can turn **only clockwise**, on the spot. Directions are numbers from `0` to `359999` (thousandths of a degree, growing clockwise). Turning clockwise by one unit takes 1 second. So turning from direction `x` to direction `y` takes `(y − x) mod 360000` seconds.

A road from `u` to `v`:

- takes `len` seconds;
- leaves `u` in direction `a`, and leaves `v` (towards `u`) in direction `b`.

To enter the road at `u`, the cart must face `a`. When it comes out at `v`, it faces the opposite of `b`, that is `(b + 180000) mod 360000`. The two directions of one road are independent, because roads bend. The same rules hold from `v` to `u`.

At junction `1` the cart may face any direction at the start. At junction `n` its direction does not matter.

Write the function `quickestCart(n, roads)` (in Python and C: `quickest_cart`) that returns this time.
