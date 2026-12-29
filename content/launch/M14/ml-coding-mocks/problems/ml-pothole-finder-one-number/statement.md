Score a pothole detector with average precision, where some real potholes are marked **hard** and neither rewarded nor punished.

**Write `finder_score(real, guess, line)`.** `real` `(m, 6)`: photo, `x1`, `y1`, `x2`, `y2`, hard (0 or 1). `guess` `(g, 6)`: photo, score, `x1`, `y1`, `x2`, `y2`. Either may have 0 rows. A box is `x1, y1, x2, y2` with `x1 < x2`, `y1 < y2`. **Overlap** = shared area / area covered together.

**Judging.** Take guesses of all photos together, highest score first (equal: input order). For each, look at **all** real potholes of the same photo, found ones too; choose the largest overlap (tie: first in input).

1. No real pothole in the photo, or largest overlap below `line`: **wrong**.
2. Else, chosen one is hard: **skipped**, however often.
3. Else, already found by an earlier guess: **wrong**.
4. Else **right**, and the pothole is found.

**Number.** Drop skipped guesses. After guess $r$ of those left:

$$p_r = \frac{\text{right guesses among the first } r}{r}$$

With $R$ real potholes that are not hard:

$$\text{score} = \frac{1}{R} \sum_{r \text{ is right}} \max_{q \ge r} p_q$$

If $R = 0$, the score is `-1`.

**Return the score and the numbers of right, wrong and skipped guesses.** Do not change the inputs.
