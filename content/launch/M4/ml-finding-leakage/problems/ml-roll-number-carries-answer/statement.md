A hostel in Kolhapur trains a model to guess which **wing** a new student will ask for. Someone left the roll number in the table, and the model became strangely good. The clerks had sat at several desks and given out roll numbers in turn, so the number may carry the wing inside it.

To test this, take a whole number $m$ and put two students in the same group when their roll numbers leave the same remainder on division by $m$. Then guess the wing of every student from the **other** students of the group:

- the guess is the wing that most of the others have; if wings are tied, the smallest wing number;
- a student who is alone in the group gets no guess, and that counts as wrong.

$$\text{share}(m) = \frac{\text{number of right guesses}}{n}$$

**Write `best_wheel(roll, wing, top)`.** `roll` is a 1-D integer array of `n` different roll numbers, `wing` a 1-D integer array of wing numbers from 0, and `top` a whole number. Return three things: the $m$ from 2 to `top` with the largest share (if several are equal, the smallest $m$), that share, and the **plain** share, which is $\text{share}(1)$: everybody is in one group and the roll number tells nothing. There may be 60000 students and `top` may be 500, so the work for one $m$ must be quick. Do not change the inputs.

The program around your function reads the cases and prints the results.
