A cricket academy has a mentoring chart. The team captain is player `1`, at the top of the chart. Every player mentors at most two others, one on the **left** and one on the **right**. Everyone except player 1 has exactly one mentor. Each player wears a different **jersey number**.

A player's **chain** is the player, then their mentor, then the mentor's mentor, and so on up to player 1.

The coach names two jersey numbers `a` and `b`. **Print the jersey number of the player lowest on the chart who is in both chains.** A player is in their own chain, so the answer can be one of the two.

The coach's memory is not perfect. **If `a` or `b` (or both) is not worn by anybody, print `-1`.** `a` and `b` may be the same number.

Write the function `commonMentor` (in Python and C: `common_mentor`) that returns this number.
