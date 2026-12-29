**Find the smallest number of swaps after which every child shares a bench with their partner.** Any two children may swap seats.

There are `m` benches with two seats each, and all `2m` seats are taken. Seats `1` and `2` are the first bench, seats `3` and `4` the second, and so on. The children have the numbers `1` to `2m`, and `2i-1` and `2i` are partners. It does not matter which partner sits on the left, or which bench a pair gets.

Write the function `fewestSwaps(seat)` (in Python and C: `fewest_swaps`), where `seat` lists the children from seat `1` to seat `2m`.
