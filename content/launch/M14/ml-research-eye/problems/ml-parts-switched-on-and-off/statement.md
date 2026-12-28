A lab in Pune trains a model for crop photos. The model has `k` optional parts, and the lab ran **every** on/off setting of them: $2^k$ runs, each with one score (higher is better).

The **gain** of part `j` in a setting where `j` is off is the score after switching on only `j`, minus the score before. So each part has $2^{k-1}$ gains, one for every setting of the other parts. A paper usually shows just one of them. For every part, report:

1. **alone**: its gain when all other parts are off;
2. **last**: its gain when all other parts are on;
3. **mean**: the plain average of all its $2^{k-1}$ gains;
4. **share**: start with every part off and switch the parts on one by one until all are on. All $k!$ orders are equally likely. The share is the average gain of part `j` at the moment it is switched on;
5. **both ways**: `1` if at least one of its gains is above 0 and at least one is below 0, otherwise `0`.

**Write `part_effects(on, score)`.** `on` is an integer array of shape `(2**k, k)` with 0 and 1, and `score` is an integer array of length `2**k`; row `r` of `on` is the setting that got `score[r]`. The rows come in **any order**. Return a float array of shape `(k, 4)` with the first four numbers, and an integer array of length `k` with the fifth. Do not change the inputs.
