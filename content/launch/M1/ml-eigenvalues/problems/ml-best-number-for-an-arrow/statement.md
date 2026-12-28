A photo shop makes copies of copies. A colour is a list of `n` ink amounts, measured from plain grey, so an amount may be negative. The copy machine turns the colour $v$ into $Av$, where `A` is a fixed `n × n` table.

The owner wants a simple label for each colour: "this one comes out $\mu$ times as strong" (say "mu"). That is rarely exact. The **gap** of a number $\mu$ is the length of what it gets wrong:

$$\text{gap}(\mu) = \|Av - \mu v\| = \sqrt{\sum_{i=0}^{n-1} \left((Av)_i - \mu \cdot v_i\right)^2}$$

**Write `best_numbers(A, V)`.** `A` is an `n × n` float array, not always equal to its transpose. `V` is an `m × n` float array with **one colour in each row**. For every colour find the $\mu$ whose gap is the smallest. Return two arrays of length `m`: these numbers, and their gaps.

- $\mu$ can be any real number, also negative.
- For the colour of `n` zeros every number has gap 0. Give `0` and `0` for it.
- There can be 20000 colours in one call, so an `m × m` table does not fit in memory.

Work out the best $\mu$ on paper first: for one colour, the squared gap is a simple curve in $\mu$.

The program around your function reads the cases and prints the results.
