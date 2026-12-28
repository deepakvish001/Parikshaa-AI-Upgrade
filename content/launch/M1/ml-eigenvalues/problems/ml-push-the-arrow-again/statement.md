A music hall is tested with one clap. A sound is a list of `n` numbers, one for each tone; a number may be negative. The walls send every sound back changed: the sound $x$ returns as $Ax$, where `A` is a fixed `n × n` table. That echo hits the walls again, and so on.

After a few hundred echoes the numbers can be too large or too small for the computer. So the engineer looks only at the **shape** of the sound. The **loudness** of a sound is the largest **size** among its numbers:

$$\text{loud}(x) = \max_i |x_i|$$

He first divides the clap by its own loudness. Then he does this `k` times:

1. work out the echo $w = Ax$;
2. write down its loudness, the **growth** $g = \text{loud}(w)$;
3. the next sound is $x = w / g$.

He divides by a loudness only, which is never negative. So the signs stay as the walls make them: never turn a sound around yourself.

If an echo is all zeros, the hall is silent from then on: the answer is a sound of `n` zeros and the growth `0`.

**Write `echo(A, clap, k)`.** `clap` is a float array of length `n`. Return the last sound `x` and the last growth `g`.

The program around your function reads the cases and prints the results.
