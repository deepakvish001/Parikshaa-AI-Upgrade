A city has `n` crossings and `m` one-way roads. The bus depot is at crossing `1` and the airport is at crossing `n`. Today at least one route leads from the depot to the airport.

For a big match the police will close **exactly two** crossings. No bus can enter or pass a closed crossing. The depot and the airport are never closed.

**Count the unordered pairs of crossings whose closing leaves no route from the depot to the airport.** A pair also counts when one of its two crossings alone would be enough.

Write the function `closingPairs(n, roads)` (in Python and C: `closing_pairs`) that returns this count.
