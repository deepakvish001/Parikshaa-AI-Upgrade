Apply the matrix `A` to a sound `k` times, rescaling after every step.

A sound is a list of `n` numbers, possibly negative. The walls turn the sound $x$ into $Ax$, where `A` is a fixed `n × n` table. The **loudness** is the largest **size** among its numbers:

$$\text{loud}(x) = \max_i |x_i|$$

First divide the clap by its own loudness. Then do this `k` times:

1. work out the echo $w = Ax$;
2. write down its loudness, the **growth** $g = \text{loud}(w)$;
3. the next sound is $x = w / g$.

A loudness is never negative, so never flip the signs yourself.

If an echo is all zeros, the answer is a sound of `n` zeros and the growth `0`.

**Write `echo(A, clap, k)`.** `clap` is a float array of length `n`.

**Return the last sound `x` and the last growth `g`.**

The surrounding program reads the cases and prints the results.
