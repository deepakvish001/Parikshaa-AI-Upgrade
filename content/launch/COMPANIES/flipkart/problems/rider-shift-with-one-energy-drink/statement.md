A rider has `n` hours in a row. Hour `i` pays `v[i]` rupees if worked and costs `w[i]` units of effort. Each hour he either works or rests; a rest hour pays nothing. **Find the largest total pay he can earn.**

- A **stretch** is a run of worked hours with no rest inside, taken as long as possible.
- The total effort of a stretch may be **at most `E`**.
- A rest of any length makes him fresh again.
- He has **one energy drink**, for **at most one** stretch. That stretch's total effort may then be at most `B`, where `B ≥ E`.

Write the function `bestEarnings(n, E, B, w, v)` (in Python and C: `best_earnings`) that returns this total.
