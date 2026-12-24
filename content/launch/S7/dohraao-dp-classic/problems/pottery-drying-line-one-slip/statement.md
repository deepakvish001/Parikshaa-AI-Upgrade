A potter's pots stand in a drying line. From left to right, pot `i` is `h[i]` cm tall. For an exhibition photo he picks some pots and keeps them in the same left to right order.

The photo should look like a rising staircase: each picked pot should be **strictly taller** than the picked pot before it. The photographer allows **at most one** exception in the whole photo: one place where the next picked pot is not taller (it may be shorter or equal). The staircase then goes on rising from that pot.

**Find the largest number of pots that can be in the photo.**

Write the function `mostPots(h)` (in Python and C: `most_pots`) that returns this number.
