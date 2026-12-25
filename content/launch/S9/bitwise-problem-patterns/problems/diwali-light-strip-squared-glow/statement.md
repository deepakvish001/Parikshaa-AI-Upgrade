A Diwali light strip has `n` bulbs in a row, and bulb `i` has a **colour code** `a[i]`.

When a block of bulbs that stand next to each other is switched on, it shows one mixed colour: the **bitwise XOR** `X` of their codes. The glow of that block is `X × X`.

The electrician tries **every** block once: every choice of a first bulb and a last bulb, including blocks of one bulb. **Find the total of all their glows, modulo 1000000007.**

Write the function `glowBill(n, a)` (in Python and C: `glow_bill`) that returns this total modulo 1000000007.
