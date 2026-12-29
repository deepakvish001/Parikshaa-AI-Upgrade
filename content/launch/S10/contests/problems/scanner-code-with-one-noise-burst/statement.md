Count the substrings of `t` that are the code `p` with one block of noise inserted inside it.

- `t` is a long reading and `p` a code of `m` letters.
- A substring `t[a..b]` is a **noisy read** if it can be made like this: cut `p` into a first part and a last part, **both non-empty**, and put between them `g` letters of noise, where `1 ≤ g ≤ G`. The noise can be any letters.

**Count the pairs `(a, b)` such that `t[a..b]` is a noisy read.** A substring counts once even if several cuts explain it. Equal strings at different positions count separately.

Write the function `countNoisy(t, p, G)` (in Python and C: `count_noisy`) that returns this count.
