A tailor pulls a thread tight between two pins, just above a soft cushion, and sews `n` beads on it, numbered from 0. Each bead sinks a little under its weight. The pins do not move.

- The thread has `n + 1` pieces. Piece $i$ joins bead $i-1$ and bead $i$; the first piece starts at the left pin and the last one ends at the right pin. Its stiffness is $p_i$.
- The cushion under bead $i$ pushes back with stiffness $q_i$.
- The weight of bead $i$ is $w_i$. A negative weight is a small hook that pulls the bead up.

Let $h_i$ be how far bead $i$ sinks, with $h_{-1} = h_n = 0$ for the pins. When all is at rest, for every bead

$$p_i \cdot (h_i - h_{i-1}) + p_{i+1} \cdot (h_i - h_{i+1}) + q_i \cdot h_i = w_i$$

**Write `bead_sinks(pull, pad, weight)`.** `pull` is a 1-D **integer** array with the `n + 1` numbers $p_i$; `pad` and `weight` are 1-D integer arrays with the `n` numbers $q_i$ and $w_i$. Return the 1-D float array `h` of length `n`. A bead may also rise: then its number is negative. Do not change the inputs.

There may be 50000 beads. A full `n × n` table of floats would then need 20 GB, and the judge gives 256 MB.

The program around your function reads the cases and prints the results.
