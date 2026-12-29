Test whether roll numbers secretly carry the **wing** a student asks for. For a whole number $m$, two students are in the same group when their roll numbers leave the same remainder on division by $m$. Guess the wing of every student from the **other** students of the group:

- the guess is the wing that most of the others have; if wings are tied, the smallest wing number;
- a student who is alone in the group gets no guess, and that counts as wrong.

$$\text{share}(m) = \frac{\text{number of right guesses}}{n}$$

**Write `best_wheel(roll, wing, top)`.** `roll` is a 1-D integer array of `n` different roll numbers, `wing` a 1-D integer array of wing numbers from 0, and `top` a whole number.

**Return three things:** the $m$ from 2 to `top` with the largest share (if several are equal, the smallest $m$), that share, and the **plain** share, which is $\text{share}(1)$: everybody is in one group and the roll number tells nothing.

There may be 60000 students and `top` may be 500, so the work for one $m$ must be quick. Do not change the inputs.
