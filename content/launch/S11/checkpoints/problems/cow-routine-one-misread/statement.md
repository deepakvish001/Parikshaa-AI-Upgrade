Find the smallest possible routine of a record, and how many possible routines there are.

- The record is a string `s` of `n` lowercase letters, one per hour of a cow's day.
- A length `p` with `1 ≤ p < n` is a **possible routine** if you can change **at most one** letter so that afterwards `s[i] = s[i + p]` for every position `i` where both exist.
- The change is made separately for every `p`; the record itself stays as it is.

Write the function `routines(s)`. **Return the smallest possible routine and the number of possible routines.**
