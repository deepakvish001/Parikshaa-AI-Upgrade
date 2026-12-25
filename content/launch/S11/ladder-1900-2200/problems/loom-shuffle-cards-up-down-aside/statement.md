A border loom in the studio has `t` threads and `t` holes, both numbered from `1`. At the start, thread `i` is in hole `i`.

The weaver has a stack of `n` shuffle cards. Card `j` is a list `p` of `t` different holes. Cards are taken in the order `1, 2, ..., n`, and each one is used in exactly one of three ways:

- **up**: the thread in hole `h` moves to hole `p[h]`, for every `h` at the same time;
- **down**: the reverse, the thread in hole `p[h]` moves to hole `h`;
- **aside**: nothing moves.

At the end, thread `i` must be in hole `goal[i]`.

**Find the smallest number of cards that are used up or down, and the number of ways that use so few.** Two ways are different if some card is treated differently, even when the card does the same thing up and down.

Write the function `fewestCards(goal, cards)` (in Python and C: `fewest_cards`). It returns the two numbers, or `-1` and `0` if the goal cannot be reached.
