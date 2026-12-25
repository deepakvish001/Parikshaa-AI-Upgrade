A delivery rider sees today's plan as `n` hours in a row. Hour `i` pays `v[i]` rupees if he works it, and costs him `w[i]` units of effort. In each hour he either works or rests. A rest hour pays nothing.

A **stretch** is a run of worked hours with no rest inside it, taken as long as possible. The total effort of a stretch may be **at most `E`**. A rest, of any length, makes him fresh again.

He also has **one energy drink**. He may use it on **at most one** stretch, and the total effort of that stretch may then be at most `B`, where `B ≥ E`.

**Find the largest total pay he can earn.**

Write the function `bestEarnings(n, E, B, w, v)` (in Python and C: `best_earnings`) that returns this total.
