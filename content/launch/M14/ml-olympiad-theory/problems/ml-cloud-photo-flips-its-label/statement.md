A weather office names the cloud in a photo with a linear classifier. The photo is `d` pixels $x_i$, each a grey level from 0 to 255. Class $j$ gets the score

$$s_j(x) = \sum_i W_{ji} x_i + b_j$$

and the photo is now given the class `y`, whose score is the largest (another class may be level with it).

Someone may change the photo to $x'$. Every new pixel must again lie **from 0 to 255**, and the size of the change is the largest change of a single pixel:

$$r = \max_i |x'_i - x_i|$$

Class $j \ne y$ is **reached** by $x'$ when $s_j(x') \ge s_y(x')$; being level is enough.

**Write `flip_radius(W, b, x, y)`.** `W` is a `(k, d)` int64 array, `b` has length `k`, `x` has length `d`. Return three things:

- `radii`: a float array of length `k`; for each class $j \ne y$ the smallest `r` that reaches it, or `-1` when no allowed photo reaches it. Put `0` at place `y`.
- `best`: the smallest `r` that reaches **any** other class, or `-1`.
- `whole`: the same smallest value when every pixel must change by a **whole number** of grey levels, or `-1`.

Pixels may change by fractions in the first two. Do not change the inputs.
