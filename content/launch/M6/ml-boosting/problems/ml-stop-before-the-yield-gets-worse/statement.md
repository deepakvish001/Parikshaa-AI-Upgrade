From error logs, find where each training run should have stopped. The log holds `K` runs of `R` rounds; rounds are counted from 1.

- A round **counts** when its error is finite and it is the first finite error of the run, or it is lower than the error of the last round that counted by **more than** `gain`. A fall within `0.000000001` of `gain` is equal to it, so does not count.
- `nan`, `inf` and `-inf` come from broken rounds. They never count.
- The run stops right after the first round where `patience` rounds in a row did not count, including rounds before the first counted one. If that never happens, it stops after round `R`.

**Write `read_runs(curves, patience, gain)`.** `curves` has shape `(K, R)`, a row per run. **Return four arrays** of shape `(K,)`:

- `best`: the last round that counted up to the stop, or 0 if none (the number of trees kept);
- `stop`: the round after which the run stops;
- `wasted`: `stop - best`;
- `missed`: the error at round `best` minus the smallest finite error in the **whole** row, also after the stop. It is 0 when `best` is 0.

Do not change the inputs.
