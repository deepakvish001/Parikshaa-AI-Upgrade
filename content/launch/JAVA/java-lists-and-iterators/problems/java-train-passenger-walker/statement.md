A train (a rake) has `c` coaches. Each coach holds the ages of its passengers in seat order; some coaches are empty. A ticket checker wants to meet the passengers one by one, coach after coach.

**Write the class `Rake` that implements `Iterable<Integer>`.** Its constructor is `Rake(int[][] coaches)`. Each call of `iterator()` gives a new walker that starts at the first passenger and moves on its own. `hasNext()` must not move it. `next()` with nobody left must throw `NoSuchElementException`.

The program around the class is written for you. It runs these commands:

- `F k`: a new walker prints up to `k` ages. If it runs out first, the program calls `next()` once more and prints `END`.
- `T k`: two new walkers, `a` and `b`. In each of `k` rounds `a` takes one passenger and then `b` takes two. A walker with nobody left gives `-`.

At the end a `for`-each loop over the rake prints the number of passengers and the sum of ages.
