A lab ran **every** on/off setting of `k` model parts. Report how much each part really adds.

**Write `part_effects(on, score)`.** `on` `(2**k, k)` of 0 and 1, `score` integers of length `2**k`; row `r` of `on` got `score[r]`, rows in **any order**.

The **gain** of part `j` in a setting with `j` off is the score after switching on only `j` minus the score before. So each part has $2^{k-1}$ gains. For every part:

1. **alone**: gain when all other parts are off;
2. **last**: gain when all other parts are on;
3. **mean**: plain average of its $2^{k-1}$ gains;
4. **share**: start all off and switch parts on one by one; all $k!$ orders equally likely. The average gain of part `j` when switched on;
5. **both ways**: `1` if at least one gain is above 0 and at least one below 0, else `0`.

**Return a float array `(k, 4)` with 1 to 4, and an integer array of length `k` with 5.** Do not change the inputs.
