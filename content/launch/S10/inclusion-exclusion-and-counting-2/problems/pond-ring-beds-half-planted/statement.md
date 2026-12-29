Count the ways to colour the empty beds of a ring so that no two neighbouring beds have the same colour.

There are `n` flower beds in a ring, numbered `1` to `n`. Bed `n` is next to bed `1`. There are `k` colours, each usable any number of times. One bed gets one colour.

`m` beds are already planted and cannot be changed. **Count the ways to plant all the other beds,** modulo `1000000007`.

Two ways are different if some bed gets a different colour. The beds already planted may break the rule among themselves.

Write the function `countPlantings(n, k, beds)` (in Python and C: `count_plantings`), where `beds` lists the planted beds as pairs `(bed, colour)`.
