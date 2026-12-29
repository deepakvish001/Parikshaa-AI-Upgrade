**Find the total glow of every block of bulbs, modulo 1000000007.**

- There are `n` bulbs in a row, and bulb `i` has a **colour code** `a[i]`.
- A block is a set of neighbouring bulbs. It shows the **bitwise XOR** `X` of their codes, and its glow is `X × X`.
- **Every** block counts once: every choice of a first bulb and a last bulb, including blocks of one bulb.

Write the function `glowBill(n, a)` (in Python and C: `glow_bill`) that returns this total modulo 1000000007.
