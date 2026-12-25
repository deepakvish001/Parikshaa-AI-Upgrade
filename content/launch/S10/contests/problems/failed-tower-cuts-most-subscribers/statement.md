A phone company has `n` towers joined by `m` two-way radio links. Some towers are **fibre towers**: they are wired to the company's main exchange. A tower has service if it is a working fibre tower, or if it can reach a working fibre tower through radio links and working towers. Right now the whole network is connected and there is at least one fibre tower.

Tower `i` serves `s_i` subscribers. When one tower fails, it stops working and all its links are gone. Then some subscribers lose service: the subscribers of the failed tower, and the subscribers of every other tower that no longer has service.

Exactly one tower is going to fail. **Find the tower whose failure makes the most subscribers lose service, and that number of subscribers.** If several towers give the same largest number, take the smallest tower number.

Write the function `worstTower(n, s, fibre, links)` (in Python and C: `worst_tower`) that returns these two values.
