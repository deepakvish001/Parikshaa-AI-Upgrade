The hostel has `n` students. Some own a cricket bat, some own a ball, some own both and some own nothing. You get two strings of `0`s and `1`s of length `n`: in `bat`, the `i`-th character is `1` if student `i` owns a bat; `ball` is the same for balls.

The captain picks **two different students** at random. Every pair of students is equally likely.

A game can start if **at least one of the two** owns a bat **and** at least one of the two owns a ball. One student who has both is enough.

**Find the probability that the game can start.** Give it as a fraction `p q` in lowest terms.

Write the function `playChance(bat, ball)` (in Python and C: `play_chance`) that returns `p` and `q`.
