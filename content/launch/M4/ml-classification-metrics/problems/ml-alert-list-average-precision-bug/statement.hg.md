`average_precision(scores, fraud)` ko theek karo taaki wo har list, ties samet, ke liye average precision lautaye.

Threshold ko har **alag** score par neeche laao, sabse upar se. Stop $i$ par **kam se kam** utne score wale saare accounts flag. $P_i$ flagged me fraud ka share, $R_i$ saare frauds me flag hue ka share, $R_0 = 0$:

$$AP = \sum_{i \ge 1} (R_i - R_{i-1}) \cdot P_i$$

Koi fraud na ho to `0.0`.

Starter me **do galtiyan**:

- accounts `0.5` (fraud) aur `0.5` (honest) 0 dete hain, par ulte order me 0.5;
- upar akela ek fraud 0 deta hai, 1 nahi;
- sample 1 sahi hai, sample 2 nahi.

**`average_precision(scores, fraud)` theek karo.** `scores` 1-D float array, `fraud` 0 aur 1 ka 1-D array. Rows ka order matter nahi karna chahiye. Dobara likh sakte ho; inputs ko mat badalna.

List me 60000 accounts aur hazaaron alag scores ho sakte hain, to tez hona chahiye. Aas paas ka program sahi hai.
