There are `m` kinds of powder, numbered `0` to `m - 1`, and `n` recipe cards. Each card needs a set of powders, written as a number: bit `j` is set if it needs powder `j`. Two cards may need the same set.

A **shelf** is a non-empty set of powder kinds. A card is **usable** if every powder it needs is on the shelf.

A shelf is **safe** if every powder on it is needed by **at least two different usable cards**.

**Count the safe shelves.**

Write the function `countShelves(m, cards)` (in Python and C: `count_shelves`) that returns the count.
