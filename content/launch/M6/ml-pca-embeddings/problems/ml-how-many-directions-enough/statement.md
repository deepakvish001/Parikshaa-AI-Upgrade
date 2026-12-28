An electricity office has a big table: $n$ days as rows, $d$ meters as columns. Each column already has its own average taken away. A tool has broken this table into **patterns** and gives one strength for each pattern, strongest first: the **singular values** $s_1 \ge s_2 \ge \dots \ge s_r$, where $r$ is the smaller of $n$ and $d$.

The variance that pattern $j$ carries, and its share of the whole, are

$$v_j = \frac{s_j^2}{n - 1} \qquad p_j = \frac{v_j}{v_1 + v_2 + \dots + v_r}$$

The office wants the fewest patterns, taken from the strongest, whose shares **together reach** `percent` out of 100. Exactly reaching it is enough. Because of rounding, a sum of shares that is at least `percent / 100 - 1e-9` counts as reached.

To keep $k$ patterns the office stores three things: $k$ numbers for each day, $k$ numbers for each meter, and the $d$ averages.

**Write `keep_enough(s, n, d, percent)`.** `s` is a 1-D float array of length $r$. Return four things: the array of variances, the array of shares, the number $k$, and how many numbers are stored. If every singular value is 0, all the shares are 0 and $k$ is 0.

The program around your function reads the cases and prints the results.
