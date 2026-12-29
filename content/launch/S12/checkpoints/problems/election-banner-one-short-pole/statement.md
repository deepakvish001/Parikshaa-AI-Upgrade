**Find the largest possible area (width times height) of a banner tied along two or more neighbouring poles.**

- There are `n` poles in one row. Pole `i` has height `h[i]`.
- A banner is a rectangle. Its width is the number of poles it covers, and it can be only as high as those poles allow.
- You may fix one bamboo extension on **at most one** pole of the banner. That pole then becomes as tall as you like.
- So the height of a banner is the **second smallest** height among its poles, counting equal heights separately.

Write the function `bestBanner(h)` (in Python and C: `best_banner`) that returns this area.
