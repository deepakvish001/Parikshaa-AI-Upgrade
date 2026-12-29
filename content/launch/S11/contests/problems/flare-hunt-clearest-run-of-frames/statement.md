A star was measured in `n` frames, in time order. Frame `i` gives `a_i`, the extra light over usual brightness (can be negative), and `v_i`, the noise (positive).

A flare is a run of consecutive frames. Let `S` be the sum of its `a_i` and `V` the sum of its `v_i`. If `S > 0`, the **score** of the run is `S² / V`. A run with `S ≤ 0` is not a flare.

**Find the largest score of any flare, as an exact fraction `p / q` in lowest terms.** If no run has `S > 0`, the answer is `0 / 1`.

Write the function `clearestRun(a, v)` (in Python and C: `clearest_run`) that returns `p` and `q`.
