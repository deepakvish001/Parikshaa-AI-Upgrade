Find the smallest total cost of cables that connect all huts, when a cable must join a valley hut to a ridge hut.

There are `p` huts in the **valley** with codes `x[1..p]` and `q` huts on the **ridge** with codes `y[1..q]`. Different huts may have the same code.

A cable joins **one valley hut and one ridge hut**. It costs `x[i] XOR y[j]`, where XOR is the bitwise exclusive or. Two valley huts can never be joined directly, and neither can two ridge huts.

**Return the smallest total cost such that all `p + q` huts are connected,** possibly through other huts.

Write the function `xorCable(p, q, x, y)` (in Python and C: `xor_cable`).
