A gym has a gate that notes every group that walks in. The trainer's screen wants to know how crowded the last few seconds were.

- `enter(t, people)`: a group of `people` persons walks in at second `t`. It returns nothing.
- `recent(t)`: return how many persons walked in during the last `window` seconds, that is, at a second `s` with `t - window < s ≤ t`.

The times `t` of all calls, taken in the order of the calls, never go down. Several calls can happen at the same second. A `recent` call counts only the groups that entered before it in the list of calls.

**Write the class `GymGate`** with the constructor `GymGate(window)` and these two methods, fast enough for many calls. In C the names are `gate_new`, `gate_enter` and `gate_recent`.
