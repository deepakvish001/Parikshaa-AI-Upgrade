A drama troupe has `n` costumes, numbered `1` to `n`. Actors walk into the costume room one at a time. Actor `i` fits only two costumes, `a_i` and `b_i` (they may be the same one).

The costume keeper **takes** a new actor if all the actors taken so far, together with the new one, can wear different costumes at the same moment. Costumes may be handed out afresh every time. Otherwise the actor is sent away and is not counted later.

A costume is **spare** if all the taken actors can still be dressed while nobody wears it.

**After each actor, report whether the actor was taken (`1` or `0`) and how many costumes are spare.**

Write the function `dressActors(n, a, b)` (in Python and C: `dress_actors`).
