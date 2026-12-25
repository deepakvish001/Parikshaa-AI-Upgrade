Farida types slogans at a printing press. Last night someone pulled out the **letter** keys of her keyboard and put them back in a mixed order. Now each letter key prints some letter, and no two keys print the same letter. Some keys may still print their own letter. The **digit** keys were not touched.

You know the slogan `p` that she was asked to type, and the long page `t` that came out. A **place** is a part of `t` with the same length as `p` that could be `p` typed on such a keyboard. So digits must be equal at the same positions, letters must face letters, and there is one fixed one-to-one change of letters for that whole part. Every place is judged on its own.

**Find how many places there are, and where the first one starts.**

Write the function `findSlogan(p, t)` (in Python and C: `find_slogan`) that returns the count and the 1-based start of the first place, or `-1` if there is none.
