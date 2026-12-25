A constellation has `n` satellites joined by `n - 1` laser links into one connected network. Satellite `i` is of model `c_i`.

A spy sees only a picture: which dots are linked, and the model written on every dot. The satellite numbers are not in the picture. Call satellites `a` and `b` **twins** if the satellites can be renumbered so that the new picture is exactly the old one (the same links between the same numbers and the same model on every number) and `a` gets the number of `b`.

**For every satellite, count its twins, including itself.**

Write the function `twins(n, model, links)` that returns the `n` counts.
