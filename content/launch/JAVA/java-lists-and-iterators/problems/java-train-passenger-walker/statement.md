Write `Rake implements Iterable<Integer>`, which walks the passengers of `c` coaches one by one, coach after coach. `Rake(int[][] coaches)` holds each coach's passenger ages in seat order; some coaches are empty.

Each `iterator()` call gives a new walker starting at the first passenger and moving on its own. `hasNext()` must not move it. `next()` with nobody left must throw `NoSuchElementException`.

The program runs:
- `F k`: a new walker prints up to `k` ages. If it runs out first, the program calls `next()` once more and prints `END`.
- `T k`: two new walkers, `a` and `b`. In each of `k` rounds `a` takes one passenger and then `b` takes two. A walker with nobody left gives `-`.

At the end a `for`-each loop prints the number of passengers and the sum of ages.
