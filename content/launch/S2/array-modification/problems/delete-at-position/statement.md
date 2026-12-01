Bhupen is a bus conductor in Guwahati. On a long route he keeps a list of the fares paid by the passengers, in seat order, from the front seat to the back. Two passengers can pay the same fare.

At a stop, the passenger in seat `p` gets off. Everybody behind that seat moves one seat forward, so there is no empty seat in the middle. Bhupen changes his list the same way: he removes the `p`-th fare and moves every later fare one place up.

**Print the list of fares after the passenger has left.**

Write the function `deleteAt(a, size, p)`. The array `a` holds `size` fares. Change `a` **in place**: every value after the `p`-th moves one box to the left. Then return the **new size**, which is one less than before. The program around it reads the input, calls your function, and prints the first new-size boxes of `a` on one line with single spaces.

`p` counts from 1. If the bus had only 1 passenger, the list becomes empty and the program prints an **empty line**.
