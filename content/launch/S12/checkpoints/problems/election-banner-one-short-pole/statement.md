An election rally ground has `n` poles in one row. Pole `i` has height `h[i]`.

A banner is tied along **two or more neighbouring poles**. It is a rectangle: its width is the number of poles it covers, and it can be only as high as those poles allow. The workers have one bamboo extension. They may fix it on **at most one** pole of the banner, and that pole then becomes as tall as they like.

So the height of a banner is the **second smallest** height among its poles, counting equal heights separately.

**Find the largest possible area (width times height) of a banner.**

Write the function `bestBanner(h)` (in Python and C: `best_banner`) that returns this area.
