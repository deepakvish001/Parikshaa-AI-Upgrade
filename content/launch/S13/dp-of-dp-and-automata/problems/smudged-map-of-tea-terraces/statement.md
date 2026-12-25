A tea garden lies on a hill. Its map is a grid with `m` rows (the terraces, from top to bottom) and `n` columns. Each square is one of these:

- `.` is a path square, where one can walk;
- `#` is a square full of tea bushes, where nobody can walk;
- `?` is smudged: it is either a path square or a bush square, and nobody knows which.

Lata's hut stands on the **first square of the top row**. The weighing shed stands on the **first square of the bottom row**. She may walk over path squares only, and one step takes her to the next square up, down, left or right. The hut and the shed squares themselves must be path squares too. The length of a walk is the number of its steps.

Each way to replace every `?` by `.` or `#` gives one possible map. A map is **good** if Lata can walk from the hut to the shed.

**Find the number of good maps, and the sum of the lengths of the shortest walks over all good maps.** Print both modulo `1000000007`.

Write the function `smudgedMaps(m, n, grid)` (in Python and C: `smudged_maps`) that returns the two numbers.
