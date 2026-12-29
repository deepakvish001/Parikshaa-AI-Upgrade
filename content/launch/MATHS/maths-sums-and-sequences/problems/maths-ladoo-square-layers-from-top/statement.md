Ladoos are stacked in square layers: the top layer is `a × a` (`a * a` ladoos), and each layer below has a side 1 bigger: `(a+1) × (a+1)`, `(a+2) × (a+2)`, and so on. Only complete layers count, and you have `N` ladoos.

**Find the largest number of complete layers, counted from the top, and the number of ladoos left over.**

A useful fact: `1*1 + 2*2 + ... + x*x = x(x+1)(2x+1)/6`.

Write the function `ladooLayers(N, a)` (in Python and C: `ladoo_layers`) that returns the two numbers. There are `t` independent cases.
