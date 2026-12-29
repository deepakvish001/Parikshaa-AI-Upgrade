Find how far each of `n` beads on a tight string sinks.

A thread between two fixed pins carries `n` beads, numbered from 0, above a soft cushion.

- It has `n + 1` pieces. Piece $i$ joins bead $i-1$ and bead $i$; the first starts at the left pin and the last ends at the right pin. Its stiffness is $p_i$.
- The cushion under bead $i$ pushes back with stiffness $q_i$.
- Bead $i$ weighs $w_i$; a negative weight pulls it up.

Let $h_i$ be how far bead $i$ sinks, with $h_{-1} = h_n = 0$ for the pins. For every bead

$$p_i \cdot (h_i - h_{i-1}) + p_{i+1} \cdot (h_i - h_{i+1}) + q_i \cdot h_i = w_i$$

**Write `bead_sinks(pull, pad, weight)`.** `pull` is a 1-D **integer** array with the `n + 1` numbers $p_i$; `pad` and `weight` are 1-D integer arrays with the `n` numbers $q_i$ and $w_i$.

**Return the 1-D float array `h` of length `n`.** A rising bead has a negative number. Do not change the inputs.

There may be 50000 beads. A full `n × n` float table would need 20 GB, and the judge gives 256 MB.

The surrounding program reads the cases and prints the results.
