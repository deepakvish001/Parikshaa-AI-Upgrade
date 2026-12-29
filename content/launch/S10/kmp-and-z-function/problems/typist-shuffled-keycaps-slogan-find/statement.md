Find every part of the text `t` that could be the pattern `p` typed on a keyboard with shuffled letter keys.

The **letter** keys were put back in a mixed order. Each letter key prints some letter, no two keys print the same letter, and some keys may still print their own. The **digit** keys were not touched.

A **place** is a part of `t` with the same length as `p` that could be `p` typed like this. So digits must be equal at the same positions, letters must face letters, and there is one fixed one-to-one change of letters for that whole part. Every place is judged on its own.

**Return the number of places and the 1-based start of the first one**, with `-1` as the start if there is none.

Write the function `findSlogan(p, t)` (in Python and C: `find_slogan`).
