A film has `n` scenes, each shot either indoors (`I`) or outdoors (`O`). There are `m` notes: a note `a x b y` means **at least one** of these is true: scene `a` is in place `x`, or scene `b` is in place `y`. A full plan follows every note.

**For each of `q` questions `a x b y`, answer `Y` if there is a full plan with scene `a` in place `x` and scene `b` in place `y`, otherwise `N`.** Return the answers as one string of length `q`.

- The questions are separate.
- If the notes alone cannot all be followed, every answer is `N`.
- `a` and `b` may be the same scene.

Write the function `whichWishesWork(n, notes, asks)` (in Python and C: `which_wishes_work`).
