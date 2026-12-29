Find the lowest player who is above or equal to both of two given jerseys in a mentoring tree. The captain is player `1`, at the top. Every player mentors at most two others, one on the **left** and one on the **right**. Everyone except player 1 has exactly one mentor. Each player wears a different **jersey number**.

A player's **chain** is the player, then their mentor, and so on up to player 1.

You get two jersey numbers `a` and `b`. **Print the jersey number of the player lowest on the chart who is in both chains.** A player is in their own chain, so the answer can be one of the two.

**If `a` or `b` (or both) is not worn by anybody, print `-1`.** `a` and `b` may be the same number.

Write the function `commonMentor` (in Python and C: `common_mentor`) that returns this number.
