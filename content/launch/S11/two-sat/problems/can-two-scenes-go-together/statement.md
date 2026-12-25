A film has `n` scenes. Each scene is shot either indoors (`I`) or outdoors (`O`).

The crew has `m` notes. A note `a x b y` means: **at least one** of these is true: scene `a` is shot in place `x`, or scene `b` is shot in place `y`. A full plan must follow every note.

The director then asks `q` questions. A question `a x b y` asks: is there a full plan in which scene `a` is in place `x` **and** scene `b` is in place `y`? The questions are separate; one question does not change another.

**For every question, answer `Y` or `N`.** Return the answers as one string of length `q`. If the notes alone cannot all be followed, every answer is `N`. In a note or a question, `a` and `b` may be the same scene.

Write the function `whichWishesWork(n, notes, asks)` (in Python and C: `which_wishes_work`).
