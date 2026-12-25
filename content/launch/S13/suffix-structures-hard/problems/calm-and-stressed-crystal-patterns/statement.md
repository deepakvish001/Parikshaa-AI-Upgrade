Nandini grows a crystal in her laboratory, one layer after another. Layer `i` has a type, a lowercase letter `s[i]`, and a strain `w[i]`.

A **pattern** is a non-empty string of types. It occurs wherever consecutive layers of the crystal have exactly these types. One occurrence is **calm** if the strains of its layers add up to at most `limit`. Otherwise it is **stressed**. So the same pattern can be calm in one place and stressed in another.

**Count the different patterns that have at least one calm occurrence and at least one stressed occurrence.** Each pattern counts once, however often it occurs.

Write the function `twoFaced(s, w, limit)` (in Python and C: `two_faced`) that returns this count.
