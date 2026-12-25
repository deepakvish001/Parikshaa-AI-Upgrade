The costume room of a drama troupe has costumes of `m` colours. There are `a[i]` costumes of colour `i`. Costumes of the same colour look exactly alike. All of them must hang in one row on a single rail.

A **twin pair** is two neighbouring costumes of the same colour. For example, a row red, red, red, blue has two twin pairs.

**Count the different rows with exactly `k` twin pairs**, modulo `1000000007`. Two rows are different if at some position their colours differ.

Write the function `countRacks(m, k, a)` (in Python and C: `count_racks`) that returns this count.
