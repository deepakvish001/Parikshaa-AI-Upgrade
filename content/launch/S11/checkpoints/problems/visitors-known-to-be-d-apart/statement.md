A prison has lost the clock times of its visiting log. It has `n` visitors, and each of them entered once, at a fixed but unknown minute. Then `m` notes of the guards are read one by one. A note `u v w` says: visitor `u` entered exactly `w` minutes after visitor `v` (a negative `w` means `u` entered earlier).

If a note cannot be true together with the notes accepted before it, the warden **throws it away**. Every other note is accepted.

The accepted notes may fix the difference between two visitors even when no note names both of them. A pair of visitors is a **D-pair** if the accepted notes force the gap between their two minutes to be exactly `D`, in either order.

**After every note, print the number of D-pairs.** Two visitors may enter at the same minute. A pair is counted once, and a visitor does not form a pair with himself.

Write the function `knownPairs(n, d, notes)` (in Python and C: `known_pairs`) that returns the number after each note.
