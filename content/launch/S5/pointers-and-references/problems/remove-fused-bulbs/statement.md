In Gokul Society, every balcony gets a string of bulbs for Diwali. The bulbs of one string are numbered `1` to `n`, and each bulb has a colour code from `1` to `100`. The numbers are only labels: the string can go in any order.

The string is a chain of links. `h` is the bulb next to the plug. For every bulb `i`, `next[i]` is the bulb that comes right after bulb `i` on the wire, or `0` if bulb `i` is the last one.

Ravi bhaiya, the society electrician, finds that one batch was bad: every bulb of colour `v` is fused. He cuts every such bulb out and joins the wire around it, so the remaining bulbs keep their order.

**For each string, print the numbers of the bulbs that are left, from the plug to the end. If no bulb is left, print `EMPTY`.**

Write a function `removeAll(col, nxt, head, v)` (in Python and C: `remove_all`) that unlinks every bulb of colour `v` and returns the first bulb that is left, or `0` if none is left. You may build real nodes with pointers or references, or work on the arrays as the input gives them; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** The bulb next to the plug can be fused too, and so can the bulb after it, and so on. Then the first bulb of the string changes. A **dummy** bulb placed in front of the first one makes this case look like every other case.
