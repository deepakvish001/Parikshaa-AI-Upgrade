A **loop invariant** is a sentence that is true **before every round** and still true after it. It says what the loop has achieved so far. For a sum: "after round i, `sum` is 1 + 2 + … + i". For the biggest value (Example 4, in the dry run): "`best` is the largest of the values read so far".

Why it helps:

- **To write the loop:** decide the sentence first, then make the start true (round 0) and make each round keep it true.
- **To check the end:** when the loop stops, the sentence plus the stopping condition must give the answer. If the sum loop stops after round n, the sentence says `sum` = 1 + … + n: exactly what we want.
- **To find a bug:** trace the loop and check the sentence after each row. The first row where it is false is where the bug is.

You do not need a formal proof. One honest sentence in a comment is enough, and it often shows an off-by-one before you even run the code.
