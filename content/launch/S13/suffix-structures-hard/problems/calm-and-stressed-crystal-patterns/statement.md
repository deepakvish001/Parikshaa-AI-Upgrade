**Count the different patterns that have at least one calm and at least one stressed occurrence.** Layer `i` of a crystal has a type `s[i]` (lowercase letter) and a strain `w[i]`.

A **pattern** is a non-empty string of types; it occurs wherever consecutive layers have exactly these types. An occurrence is **calm** if its strains add up to at most `limit`, else **stressed**.

Each pattern counts once, however often it occurs.

Write `twoFaced(s, w, limit)` (in Python and C: `two_faced`) that returns this count.
