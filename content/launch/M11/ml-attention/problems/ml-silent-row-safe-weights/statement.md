A small attention program worked for weeks. Then a teacher spoke very loudly, one listener was left with nobody to hear, and the table filled up with `nan` (not a number). **The starter holds that program. Repair it.**

`scores` is a float array of shape `(n, m)`: row `i` holds listener `i`'s scores for `m` speakers. `keep` is a bool array of the same shape: `True` means that the listener may hear this speaker. For each row, with the sums only over the kept places:

$$W_{ij} = \frac{\exp(s_{ij})}{\sum_{r\ \text{kept}} \exp(s_{ir})} \qquad L_i = \log \sum_{r\ \text{kept}} \exp(s_{ir})$$

`log` is the natural logarithm. What the function must stand:

- A **kept** score is a finite number between `-1e300` and `1e300`. The true weights and the true $L_i$ are always ordinary finite numbers, even when $\exp(s_{ij})$ is not.
- A **hidden** score can be anything, also `nan`, `inf` or `-inf`. It must not change any answer, and its weight is exactly 0.
- A row with no kept place is **silent**: all its weights are 0 and $L_i$ is `-inf`, the log of an empty sum.

**Write `safe_weights(scores, keep)`.** Return `W` of shape `(n, m)` and `L` of shape `(n,)`, both float arrays. A weight too small for a float may be 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
