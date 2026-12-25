A gardener starts at plot `1` of a land with `k` plots. There are `m` one-way paths. Path `u v w` leads from plot `u` to plot `v`, and every time she walks it she picks `w` flowers (they grow back at once). She may use any path any number of times. Every plot has at least one path leaving it.

**Find the smallest number of paths she has to walk to pick at least `target` flowers in total.** If no walk of any length can reach `target`, the answer is `-1`.

Write the function `fewestPaths(k, paths, target)` (in Python and C: `fewest_paths`) that returns it.
