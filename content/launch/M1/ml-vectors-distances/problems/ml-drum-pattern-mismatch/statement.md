A tabla teacher writes a pattern as `n` beats. Every beat holds a code from 0 to 9: `0` is silence, and every other code names one stroke. The code is only a **name**: stroke 9 is not "bigger" than stroke 1, just different.

The student plays the same `n` beats. A beat is **missed** when the student's code is not the teacher's code at the same place. Playing during a silence, or staying silent at a stroke, is a miss too.

The number of places where two lists of the same length differ is called the **Hamming distance**. With $a$ for the teacher's list and $b$ for the student's:

$$H = \text{number of places } i \text{ with } a_i \ne b_i \qquad \text{share} = \frac{H}{n}$$

Here $a_i$ and $b_i$ are the two codes at beat $i$, and the share says which part of all `n` beats was missed.

**Write `beats_missed(teacher, student)`.** Both are 1-D integer arrays of length `n`. Return the number of missed beats and their share of all `n` beats, in this order. Do not change the inputs.

The program around your function reads the cases and prints the results.
