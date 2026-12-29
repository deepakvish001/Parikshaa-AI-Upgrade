A bonus `F(s, s2)` is given for each move from room `s` to room `s2`. Such a table is **honest** (potential-based, so it never changes the best behaviour) if every room `s` has a mark $\Phi(s)$ such that every move's bonus is

$$F(s, s_2) = \gamma \cdot \Phi(s_2) - \Phi(s)$$

where $\gamma$ is `gamma`. Decide whether marks exist and find them.

**Write `find_marks(n, src, dst, bonus, gamma)`.** Rooms are 0 to `n - 1`. Move `i` goes from room `src[i]` to room `dst[i]` with bonus `bonus[i]`.

- If no marks explain **all** moves, return `None`.
- Else return the `n` marks as a float array.

Two rooms are in the same **group** when a chain of moves joins them, in either direction. In some groups only one set of marks fits: return it. In others many fit: return the one in which the **lowest-numbered room of the group has mark 0**. A room without moves is its own group.

A move may lead back to the same room, and a pair of rooms may repeat. A move is explained when both sides differ by at most 0.000001. In a table that is not honest, any marks leave some move wrong by more than 0.0001. Do not change the inputs.
