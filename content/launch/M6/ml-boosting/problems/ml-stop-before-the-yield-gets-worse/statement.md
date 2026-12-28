A yield model adds one tree a round. After each round we measure its error, in quintals, on farms kept aside. The night's log holds `K` such runs of `R` rounds each. Every run was left on to the last round. **Read the log and say where each run should have been stopped.**

Rounds are counted from 1. Read a run from left to right with these rules:

- A round **counts** when its error is a finite number and it is the first finite error of the run, or it is lower than the error of the last round that counted by **more than** `gain`. A fall within `0.000000001` of `gain` is equal to it, so it does not count.
- `nan`, `inf` and `-inf` come from a broken round. They never count.
- The run stops right after the first round where `patience` rounds in a row did not count. Rounds before the first counted one are included. If that never happens, it stops after round `R`.

**Write `read_runs(curves, patience, gain)`.** `curves` has shape `(K, R)`, one row a run. Return four arrays of shape `(K,)`:

- `best`: the last round that counted up to the stop, or 0 if none did. It is also the number of trees we keep;
- `stop`: the round after which the run stops;
- `wasted`: `stop - best`, the trees that were built and thrown away;
- `missed`: the error at round `best` minus the smallest finite error in the **whole** row, also after the stop. It is 0 when `best` is 0.

Do not change the inputs. The program around your function reads the cases and prints the results.
