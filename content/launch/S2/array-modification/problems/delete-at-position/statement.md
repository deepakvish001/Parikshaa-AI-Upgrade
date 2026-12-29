Delete the `p`-th value of an array of fares and **print the list that remains**.

The fares are in seat order, front to back, and 2 passengers can pay the same fare. The passenger in seat `p` gets off, so every later fare moves one place forward, leaving no gap.

Write the function `deleteAt(a, size, p)`. The array `a` holds `size` fares. Change `a` **in place**: every value after the `p`-th moves one box left. Then return the **new size**, one less than before. The surrounding program reads the input, calls your function, and prints the first new-size boxes of `a` on one line with single spaces.

`p` counts from 1. If the bus had only 1 passenger, the list becomes empty and an **empty line** is printed.
