A loom has `t` threads and `t` holes, numbered from `1`, and at the start thread `i` is in hole `i`. There are `n` shuffle cards, and card `j` is a list `p` of `t` different holes. At the end, thread `i` must be in hole `goal[i]`.

Cards are taken in the order `1, 2, ..., n`, and each is used in exactly one of three ways:

- **up**: the thread in hole `h` moves to hole `p[h]`, for every `h` at the same time;
- **down**: the reverse, the thread in hole `p[h]` moves to hole `h`;
- **aside**: nothing moves.

**Find the smallest number of cards used up or down, and the number of ways that use so few.** Two ways are different if some card is treated differently, even when the card does the same thing up and down.

Write the function `fewestCards(goal, cards)` (in Python and C: `fewest_cards`). It returns the two numbers, or `-1` and `0` if the goal cannot be reached.
