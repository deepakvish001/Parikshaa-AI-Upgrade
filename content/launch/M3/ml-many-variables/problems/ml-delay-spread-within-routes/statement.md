Some trains run late because of their route, and some for reasons that change every day. A railway office wants to know how much of the spread in arrival times comes from the **route**. It has lost the list of single trains. What is left are slips, written by station staff. One slip tells about some trains of **one** route:

- `route`, a number from `1` to `R`;
- `count`, how many trains the slip is about;
- `mean`, their mean time;
- `var`, the variance of their times around that mean, with divisor `count`.

A route can have many slips. A slip with `count` 0 says nothing, whatever its other numbers are, and a route may have no trains at all.

Think of all the trains together, $N$ of them, with mean $m$. Let route $r$ have $n_r$ trains, with mean $m_r$ and variance $v_r$ (divisor $n_r$) over **all** its trains. The office wants:

$$\text{inside} = \frac{1}{N} \sum_{r} n_r v_r \qquad \text{between} = \frac{1}{N} \sum_{r} n_r (m_r - m)^2$$

$$\text{share} = \frac{\text{between}}{\text{inside} + \text{between}}$$

**Write `route_share(route, count, mean, var, R)`.** The first four are 1-D arrays, one value a slip. Return five numbers: $m$, inside, between, inside + between, and share. If inside + between is at most `0.000000001`, share is `0`. Do not change the inputs.

Times are in seconds from a fixed moment, so they can be near a million while the trains differ by only a few seconds. The answer must stay correct for them.

The program around your function reads the cases and prints the results.
