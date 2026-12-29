Put kettles in some rooms of a tree so that every room gets tea, at the smallest total cost.

- There are `n` rooms joined by `n - 1` corridors, and you can walk from any room to any other.
- A kettle in room `i` costs `c[i]` rupees.
- A room with a kettle makes its own tea.
- A room without one must be given to **one** kettle room **directly joined** to it.
- One kettle serves at most `k` rooms **besides its own**.

**Return the smallest total cost.**

Write the function `cheapestKettles(c, edges, k)` (in Python and C: `cheapest_kettles`) that returns it.
