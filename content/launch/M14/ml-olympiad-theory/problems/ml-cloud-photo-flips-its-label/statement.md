Find how little each pixel must change, at most, before a linear image classifier can prefer another class.

**Write `flip_radius(W, b, x, y)`.** `W` `(k, d)` int64, `b` length `k`, `x` length `d`: pixels $x_i$ from 0 to 255. Class $j$ scores

$$s_j(x) = \sum_i W_{ji} x_i + b_j$$

and `y` is the class now given (largest score; another may be level). A new photo $x'$ keeps every pixel **from 0 to 255**, and the change size is

$$r = \max_i |x'_i - x_i|$$

Class $j \ne y$ is **reached** by $x'$ when $s_j(x') \ge s_y(x')$; level is enough.

**Return three things:**

- `radii`, float array of length `k`: for each $j \ne y$ the smallest `r` that reaches it, or `-1` if no allowed photo does; `0` at place `y`;
- `best`: the smallest `r` reaching **any** other class, or `-1`;
- `whole`: the same when every pixel must change by a **whole number** of levels, or `-1`.

Pixels may change by fractions in the first two. Do not change the inputs.
