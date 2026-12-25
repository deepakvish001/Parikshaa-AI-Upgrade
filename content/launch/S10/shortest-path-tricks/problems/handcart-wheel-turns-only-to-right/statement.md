Gopal pushes a vegetable handcart from junction `1` to junction `n` on hill roads. Roads can be used in both directions.

The front wheel is jammed, so the cart can turn **only clockwise**, on the spot. Directions are numbers from `0` to `359999` (thousandths of a degree, growing clockwise), and turning clockwise by one unit takes 1 second. To turn from direction `x` to direction `y` takes `(y − x) mod 360000` seconds.

A road from `u` to `v` takes `len` seconds. It leaves `u` in direction `a`, and it leaves `v` (towards `u`) in direction `b`. To enter the road at `u`, the cart must face `a`. When it comes out at `v`, it faces the opposite of `b`, that is `(b + 180000) mod 360000`. The two directions of one road are independent, because hill roads bend. The same rules hold when the road is used from `v` to `u`.

At junction `1` the cart may face any direction at the start. At junction `n` its direction does not matter.

**Find the fewest seconds to reach junction n**, or `-1` if it cannot be reached.

Write the function `quickestCart(n, roads)` (in Python and C: `quickest_cart`) that returns this time.
