Kabir trains a puppy robot to fetch a slipper. To help it learn, he gives a toffee bonus `F(s, s2)` for each move from room `s` to room `s2`. A bad table of bonuses teaches the wrong thing: the puppy runs in circles for toffees. One kind of table is safe. Every room `s` has a secret **mark** $\Phi(s)$, and the bonus of every move is

$$F(s, s_2) = \gamma \cdot \Phi(s_2) - \Phi(s)$$

where $\gamma$ is `gamma`, the discount. Such a table never changes which behaviour is best. We call it **honest**.

Kabir shows you a table but no marks. **Write `find_marks(n, src, dst, bonus, gamma)`.** Rooms are numbered from 0 to `n - 1`. Move `i` goes from room `src[i]` to room `dst[i]` and has the bonus `bonus[i]`. Decide whether some marks explain **all** the moves.

- If not, return `None`.
- If yes, return the `n` marks as a float array.

Two rooms are in the same **group** when a chain of moves joins them, used in either direction. In some groups only one set of marks fits: return that one. In the others many sets fit: return the one in which the **lowest-numbered room of the group has mark 0**. A room without moves is a group of its own.

A move may lead back to the same room, and the same pair of rooms may come several times. Count a move as explained when both sides differ by at most 0.000001. In a table that is not honest, any marks leave some move wrong by more than 0.0001. Do not change the inputs.

The program around your function reads the cases and prints the results.
