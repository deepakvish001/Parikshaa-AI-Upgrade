Count the places where two lists differ, and their share of all places.

A tabla pattern is `n` beats, each a code from 0 to 9: `0` is silence and other codes name strokes. A code is only a **name**: stroke 9 is not "bigger" than stroke 1, just different.

A beat is **missed** when the student's code differs from the teacher's code at the same place, silences included.

The number of differing places is the **Hamming distance**. With $a$ for the teacher and $b$ for the student:

$$H = \text{number of places } i \text{ with } a_i \ne b_i \qquad \text{share} = \frac{H}{n}$$

**Write `beats_missed(teacher, student)`.** Both are 1-D integer arrays of length `n`.

**Return the number of missed beats and their share of all `n` beats, in this order.** Do not change the inputs. The surrounding program reads the cases and prints the results.
