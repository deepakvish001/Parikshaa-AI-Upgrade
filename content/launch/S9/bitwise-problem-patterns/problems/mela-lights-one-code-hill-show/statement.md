A string of `n` bulbs hangs over a mela, and bulb `i` has the brightness `a[i]`. The controller takes one **code** `x` (a non-negative integer) and changes every bulb to `a[i] ^ x`, where `^` is bitwise XOR.

The show looks good when the new brightness forms a **hill**: it **strictly rises** from the first bulb up to one peak bulb, and then **strictly falls** to the last bulb. The peak can be any bulb, also the first or the last one, so a row that only rises or only falls is a hill too.

**Find the smallest code `x` that turns the string into a hill, or `-1` if no code does.**

Write the function `hillCode(n, a)` (in Python and C: `hill_code`) that returns this code.
