The scanner over a sorting belt writes one long reading `t`. A parcel code `p` of `m` letters should appear in it, but a burst of noise may hit the scanner **in the middle of a code**.

A substring `t[a..b]` is a **noisy read** if it can be made from `p` like this: cut `p` into a first part and a last part, **both non-empty**, and put between them a block of noise of `g` letters, where `1 ≤ g ≤ G`. The noise can be any letters.

**Count the pairs of positions `(a, b)` such that `t[a..b]` is a noisy read.** A substring counts once even if several cuts explain it. Equal strings at different positions count separately.

Write the function `countNoisy(t, p, G)` (in Python and C: `count_noisy`) that returns this count.
