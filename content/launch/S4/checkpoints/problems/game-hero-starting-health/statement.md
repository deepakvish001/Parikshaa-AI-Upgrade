In a video game, the hero passes through `n` rooms in order. Room `i` changes the health by `change[i]`: a positive number is a potion and a negative number is a trap. You pick the starting health, a positive integer.

The hero must have health **at least `1` after every room**, and **at least `goal` after the last room**, to fight the boss.

**Find the smallest starting health that works.**

Write the function `startHealth(goal, change)` (in Python and C: `start_health`) that returns it.
