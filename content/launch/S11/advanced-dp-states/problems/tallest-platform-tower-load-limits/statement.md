A stage crew wants to build a tall tower for a dance scene. It has `n` platforms. Platform `i` weighs `w[i]` kilograms, is `h[i]` units high, and can bear at most `c[i]` kilograms on top of it.

A tower is one vertical stack of some of the platforms. You choose which platforms to use and in which order, and each platform is used at most once. For **every** platform in the tower, the total weight of all platforms above it must be at most its `c[i]`.

**Find the greatest possible total height of a tower.**

Write the function `tallestStack(n, w, c, h)` (in Python and C: `tallest_stack`) that returns this height.
