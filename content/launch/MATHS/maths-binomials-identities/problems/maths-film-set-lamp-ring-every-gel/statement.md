**Count the different designs of a round ring of `n` lamps**, modulo `1000000007`. Each lamp gets one of `k` gel colours, and **every one of the `k` colours must be used at least once**.

- The ring can be turned round, and it can be hung back to front. So two colourings are the **same design** if one becomes the other by turning, by flipping over, or both.
- If no colouring uses every colour, the count is `0`.
- There are `t` questions.

Write the function `lampRings(queries)` (in Python and C: `lamp_rings`) that returns one answer for each question `(n, k)`.
