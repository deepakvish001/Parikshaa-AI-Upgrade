For Diwali, a sweet maker stacks ladoos in square layers. The top layer is an `a × a` square, so it has `a * a` ladoos. Each layer below has a side that is 1 bigger: `(a+1) × (a+1)`, then `(a+2) × (a+2)`, and so on. A layer is used only if it is complete. The sweet maker has `N` ladoos.

**Find the largest number of complete layers, counted from the top, and the number of ladoos left over.**

A useful fact: `1*1 + 2*2 + ... + x*x = x(x+1)(2x+1)/6`.

Write the function `ladooLayers(N, a)` (in Python and C: `ladoo_layers`) that returns the two numbers. There are `t` independent cases.
