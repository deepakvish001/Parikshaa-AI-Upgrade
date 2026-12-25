A town bus runs on a ring route. A walk along the route visits every stop once, beginning at the current first stop.

**Write the class `Route`** so that `for...of`, spread and destructuring work on it:

- `add(name)` puts a new stop at the end of the walk;
- `move(k)` moves the first stop `k` places forward along the ring;
- `drop()` removes the first stop; the next one becomes first.

`move` and `drop` do nothing on an empty route. The program may run **several walks of the same route at the same time**, and may stop a walk early. Every new walk must start at the first stop again.
