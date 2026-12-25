A film set has a huge round dome of radius `R`, with its centre at `(0, 0, 0)`. A camera can be fixed only at a point `(x, y, z)` with **integer** coordinates that lies exactly on the dome: `x² + y² + z² = R²`. Height is `z`, and it can be negative because the set also has a lower half.

You get `q` questions `lo hi`. **For each one, count the camera spots with `lo ≤ z ≤ hi`.** Spots are different if any of the three coordinates differs.

A useful fact you may use. For `m > 0`, the number of integer pairs `(x, y)` with `x² + y² = m` is 0 if some prime of the form `4t+3` appears an odd number of times in `m`. Otherwise it is `4 · (e1+1) · (e2+1) · ...`, where `e1, e2, ...` are the exponents of the primes of the form `4t+1` in `m`. For `m = 0` there is one pair.

Write the function `countSpots(R, queries)` (in Python and C: `count_spots`) that returns one count per question.
