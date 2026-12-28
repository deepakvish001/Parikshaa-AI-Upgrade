**Interviewer:** "A city sends a scooter with a camera through its streets. A model draws boxes around potholes, each with a score. People have marked the real potholes. Give me one number that says how good the model is, and write every step yourself."

A box is `x1, y1, x2, y2` with `x1 < x2` and `y1 < y2`. For two boxes, the **overlap** is the area they share divided by the area they cover together. Some real potholes are marked **hard**: they are half under water, and we neither reward nor punish the model for them.

**Judging.** Take the guesses of all photos together, from the highest score to the lowest; equal scores stay in input order. For each guess, look at **all** real potholes of the same photo, also those already found. Choose the one with the largest overlap; if equal, the one that comes first in the input. Then:

1. If the photo has no real pothole, or the largest overlap is below `line`, the guess is **wrong**.
2. Else, if the chosen pothole is hard, the guess is **skipped**, however often this happens.
3. Else, if the chosen pothole was already found by an earlier guess, the guess is **wrong**.
4. Else it is **right**, and the pothole is now found.

**The number.** Drop the skipped guesses. After guess number $r$ of those left, the precision is

$$p_r = \frac{\text{right guesses among the first } r}{r}$$

Let $R$ be the number of real potholes that are not hard. Every right guess, at place $r$, brings the largest precision found at place $r$ or any later place:

$$\text{score} = \frac{1}{R} \sum_{r \text{ is right}} \max_{q \ge r} p_q$$

If $R = 0$, the score is `-1`.

**Write `finder_score(real, guess, line)`.** `real` has shape `(m, 6)` with the columns photo, `x1`, `y1`, `x2`, `y2`, hard (0 or 1). `guess` has shape `(g, 6)` with the columns photo, score, `x1`, `y1`, `x2`, `y2`. Either of them can have 0 rows. Return the score and the numbers of right, wrong and skipped guesses. Do not change the inputs.
