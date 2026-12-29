From partial group summaries, split total variance into within-route and between-route parts.

Each slip describes some trains of **one** route: `route` (1 to `R`), `count`, `mean` time, and `var` (divisor `count`). A route can have many slips; a slip with `count` 0 says nothing; a route may have no trains.

With $N$ trains in all, mean $m$, and route $r$ having $n_r$ trains with mean $m_r$ and variance $v_r$ (divisor $n_r$):

$$\text{inside} = \frac{1}{N} \sum_{r} n_r v_r \qquad \text{between} = \frac{1}{N} \sum_{r} n_r (m_r - m)^2$$

$$\text{share} = \frac{\text{between}}{\text{inside} + \text{between}}$$

**Write `route_share(route, count, mean, var, R)`.** The first four are 1-D arrays, one value per slip.

**Return five numbers:** $m$, inside, between, inside + between, share. If inside + between is at most `0.000000001`, share is `0`. Do not change the inputs.

Times can be near a million while differing by seconds; stay accurate. The surrounding program reads the cases and prints the results.
