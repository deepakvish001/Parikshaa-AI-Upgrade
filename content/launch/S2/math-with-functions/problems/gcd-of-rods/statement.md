Ramesh is a carpenter in Jaipur. He has `n` wooden rods for a school bookshelf. He wants to cut **every** rod into pieces of **one same length**, with **no wood left over**. Longer pieces mean fewer cuts, so he wants the pieces to be **as long as possible**.

**What is the longest piece length that cuts every rod exactly, with nothing left over?**

A length works for a rod when it divides the rod's length. It works for all the rods when it divides every length.

Write a function `gcdOf(a, b)` with Euclid's rule. Then read the rods one by one and keep a **running gcd**: the gcd of the rods read so far. You do not need to store the lengths.

If there is only one rod, the answer is its own length: one piece, no cut.
