From many recipe books we know how often each word was seen near each **context word**. The raw counts mislead: "salt" is near everything. We want to know which two words meet **more often than luck alone** would make them meet.

`C` is a table of counts with shape `(W, K)`. $C_{ij}$ says how often word $i$ was seen near context $j$. Let $N$ be the sum of all cells, $R_i$ the sum of row $i$ and $S_j$ the sum of column $j$. Then

$$P(i, j) = \frac{C_{ij}}{N} \qquad P(i) = \frac{R_i}{N}$$

For the contexts the shares are made a little more even, with a given power $\alpha$:

$$P_\alpha(j) = \frac{S_j^{\alpha}}{\sum_k S_k^{\alpha}}$$

The sum runs over all contexts $k$. The value of a cell compares what was seen with what luck would give, and a negative value becomes 0:

$$M_{ij} = \max\left(0, \log_2 \frac{P(i, j)}{P(i) \, P_\alpha(j)}\right)$$

The logarithm has base 2. A cell with count 0 has the value 0, also when its whole row or column is 0. If all counts are 0, the whole result is 0.

**Write `company_table(C, alpha)`.** `C` is a whole number array and `alpha` a float. Return the float array $M$ with the shape of `C`. Do not change `C`. No infinite value and no not-a-number may appear in the result.
