You get the lengths of `n` rods. Cut **every** rod into pieces of **one same length**, with **no wood left over**. **What is the longest piece length that works for every rod?** A length works for all the rods when it divides every rod's length.

Write a function `gcdOf(a, b)` with Euclid's rule. Then read the rods one by one and keep a **running gcd**: the gcd of the rods read so far. You do not need to store the lengths.

If there is only one rod, the answer is its own length: one piece, no cut.
