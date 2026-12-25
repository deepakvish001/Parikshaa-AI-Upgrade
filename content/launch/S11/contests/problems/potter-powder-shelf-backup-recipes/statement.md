Salim glazes pots. There are `m` kinds of powder, numbered `0` to `m - 1`, and he has `n` recipe cards. Each card needs a certain set of powders. It is written as a number: bit `j` is set if the card needs powder `j`. Two cards may need the same set.

He will keep a **shelf**: a non-empty set of powder kinds. A card is **usable** if every powder it needs is on the shelf.

A shelf is **safe** if every powder on it is needed by **at least two different usable cards**. Then, if one card gets lost, no powder on the shelf is wasted.

**Count the safe shelves.**

Write the function `countShelves(m, cards)` (in Python and C: `count_shelves`) that returns the count.
