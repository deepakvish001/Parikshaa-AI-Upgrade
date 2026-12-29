**Count the unordered pairs of crossings whose closing leaves no route from the depot to the airport.** A pair also counts when one of its two crossings alone would be enough.

- There are `n` crossings and `m` one-way roads. The depot is at crossing `1` and the airport at crossing `n`.
- At least one route leads from the depot to the airport.
- **Exactly two** crossings are closed. Nothing can enter or pass a closed crossing.
- The depot and the airport are never closed.

Write the function `closingPairs(n, roads)` (in Python and C: `closing_pairs`) that returns this count.
