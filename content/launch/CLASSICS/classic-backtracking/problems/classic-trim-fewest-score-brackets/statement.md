**Return every different balanced note that can be made by deleting the fewest brackets**, sorted. The note has small letters and the brackets `(` and `)`; only brackets may be deleted.

A note is **balanced** when every `(` has its own `)` later in the note, and every `)` has its own `(` earlier.

Write the function `balancedNotes(s)` (in Python: `balanced_notes`). Two ways of deleting that leave the same text count once. Sorted means dictionary order, where `(` comes before `)`, and both come before the letters.
