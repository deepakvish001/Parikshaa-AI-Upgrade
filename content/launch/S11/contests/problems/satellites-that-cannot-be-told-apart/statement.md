`n` satellites are joined by `n - 1` links into one network. Satellite `i` is of model `c_i`.

A picture shows only which dots are linked and the model on every dot, not the satellite numbers. Satellites `a` and `b` are **twins** if the satellites can be renumbered so that the new picture is exactly the old one (the same links between the same numbers and the same model on every number) and `a` gets the number of `b`.

**For every satellite, count its twins, including itself.**

Write the function `twins(n, model, links)` that returns the `n` counts.
