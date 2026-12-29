**Find the number of good maps, and the sum of the lengths of the shortest walks over all good maps.** Print both modulo `1000000007`.

- A map is a grid with `m` rows and `n` columns. Each square is:
  - `.`: a path square, where one can walk;
  - `#`: a bush square, where nobody can walk;
  - `?`: smudged, either a path square or a bush square.
- Each way to replace every `?` by `.` or `#` gives one possible map.
- Lata's walk starts on the **first square of the top row** and ends on the **first square of the bottom row**. It goes over path squares only, one step up, down, left or right. These two squares must be path squares too.
- The length of a walk is the number of its steps.
- A map is **good** if there is such a walk.

Write the function `smudgedMaps(m, n, grid)` (in Python and C: `smudged_maps`) that returns the two numbers.
