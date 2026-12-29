Given a class in 2 arrays, put the children in a random order so that every child keeps their own marks.

- `names` has shape `(n,)`: one name per child.
- `marks` has shape `(n, d)`: a row per child, a column for each of `d` subjects.

Row `i` of `marks` belongs to `names[i]`.

A **permutation** is the row numbers `0` to `n − 1` in a random order, each exactly once. Make it from the **seed**, a whole number that fixes the random result, using this call exactly once:

`order = np.random.default_rng(seed).permutation(n)`

Then **new row `i` is old row `order[i]`**. With `order = [2, 0, 1]`, old row 2 comes first, then old row 0, then old row 1.

**Write `shuffle_together(names, marks, seed)`.**

**Return the names and the marks in the new order, as two arrays.** Do not change the inputs. The surrounding program reads the cases and prints the new list.
