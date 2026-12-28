The train is two hours late, so some friends play a board game with two odd dice. The first die has the numbers 1 to `a` on its faces, the second has 1 to `b`. On each die every face is equally likely, and one die does not affect the other.

One **outcome** is a pair (number on the first die, number on the second die). There are $a \cdot b$ outcomes, and all of them are equally likely. So the chance of any event $E$ is

$$P(E) = \frac{\text{number of outcomes in } E}{\text{number of all outcomes}}$$

A player moves ahead when the sum of the two numbers is **at least** `s`.

**Write `reach_chance(a, b, s)`.** It gets three whole numbers and returns the chance, from 0 to 1, that the sum is `s` or more.

A pair counts by its place: with two ordinary dice, (2, 5) and (5, 2) are two different outcomes. If `s` is so small that every pair reaches it, the answer is 1. If no pair reaches it, the answer is 0.

The program around your function reads the cases and prints the results.
