The hostel has `n` rooms joined by `n - 1` corridors, and you can walk from any room to any other. In exam week the students want tea at night.

You may put a kettle in any rooms you like. A kettle in room `i` costs `c[i]` rupees. Then **every room must get its tea**:

- a room with a kettle makes its own tea;
- a room without a kettle must be given to **one** room that has a kettle and is **directly joined** to it by a corridor;
- one kettle can serve at most `k` rooms **besides its own**.

**Find the smallest total cost of the kettles.**

Write the function `cheapestKettles(c, edges, k)` (in Python and C: `cheapest_kettles`) that returns it.
