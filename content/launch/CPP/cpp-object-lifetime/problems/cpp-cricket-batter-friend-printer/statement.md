A cricket club keeps one object for every batter. Its runs and balls are **private**, and there are no getters.

**Write the class `Batter`** with these members and friends:

- `Batter(string name, long long runs, long long balls)`.
- `void face(int r)`: one more ball, and `r` more runs.
- A friend `operator<<` that writes `name runs(balls) sr=K`. `K` is `runs * 100 / balls` rounded down, and `0` if no ball was faced.
- A friend `const Batter& faster(const Batter& a, const Batter& b)` that returns the batter with the higher strike rate. Compare the **exact** values of `runs / balls`, not the rounded `K`. A batter with no ball has rate `0`. If the rates are equal, return `a`.

The program around the class reads the commands: `s i` prints batter `i`, `b i r` calls `face(r)`, `f i j` prints `faster` of `i` and `j`, and `v i j` prints both as `A vs B` in one `cout` chain.
