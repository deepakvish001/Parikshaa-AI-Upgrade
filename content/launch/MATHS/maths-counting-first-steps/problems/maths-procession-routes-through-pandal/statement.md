**Count the routes on a grid from crossing `(0, 0)` to crossing `(h, w)` that pass through crossing `(p, q)`**, modulo `1000000007` (the remainder after dividing by it).

- `(h, w)` is `h` blocks down and `w` blocks right of the start.
- In one step you walk one block **down** or one block **right**, never up or left.
- The crossing `(p, q)` may also be the start or the end.
- Two routes are different if at some step one goes down and the other goes right.

Write the function `routes(h, w, p, q)` that returns this remainder.
