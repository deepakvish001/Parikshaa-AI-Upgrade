A temple pond has `n` flower beds around it in a ring, numbered `1` to `n`. Bed `n` is next to bed `1`. The gardener has flowers of `k` colours, as many of each as he likes. One bed gets one colour.

`m` beds are already planted, and they cannot be changed. **Count the ways to plant all the other beds so that no two neighbouring beds have the same colour,** modulo `1000000007`.

Two ways are different if some bed gets a different colour. The beds that are already planted may break the rule among themselves.

Write the function `countPlantings(n, k, beds)` (in Python and C: `count_plantings`), where `beds` lists the planted beds as pairs `(bed, colour)`.
