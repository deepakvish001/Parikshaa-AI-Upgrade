A temple has `n` bells in a row. The keeper Meera must set bell `i` to one of two settings: setting `A` gives it `a[i]` pending strikes, setting `B` gives it `b[i]`.

After that, Kabir and Meera take turns, **Kabir first**. A turn picks one bell and removes **one or more** of its pending strikes. The player who removes the last strike of all **wins**. Both play as well as possible.

**Count the settings of all bells with which Meera wins**, modulo `1000000007`, and **find the smallest such setting**: the string of `n` letters, compared from bell 1, with `A` before `B`. Two settings are different if some bell has a different letter, even when `a[i] = b[i]`.

Write the function `setBells(n, a, b)` (in Python and C: `set_bells`).
