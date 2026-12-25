A vet fits an activity sensor on a sick cow. Every hour the sensor writes one lowercase letter for what the cow mostly did. The record is a string `s` of length `n`.

The vet looks for a routine. A length `p` with `1 ≤ p < n` is a **possible routine** if she can change **at most one** letter of the record so that afterwards `s[i] = s[i + p]` for every position `i` where both exist. The change is made separately for every `p`, and the record itself stays as it is.

**Find the smallest possible routine and the number of possible routines.**

Write the function `routines(s)`.
