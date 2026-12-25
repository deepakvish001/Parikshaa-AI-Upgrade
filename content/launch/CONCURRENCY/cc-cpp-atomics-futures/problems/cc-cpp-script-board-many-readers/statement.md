A film set has a call board with `n` numbers on it. Many crew members read the board; a few change it. **Readers may look at the same time, but a change needs the board all to itself.**

**Write the class `CallBoard`**:

- `explicit CallBoard(vector<long long> start)` keeps the numbers.
- `template <class F> void look(F f) const` calls `f(cells)` once, where `cells` is a `const vector<long long>&`. Several `look` calls must be able to run `f` together. No change may run at that time.
- `template <class F> void change(F f)` calls `f(cells)` once with a `vector<long long>&`. While it runs, no other `change` and no `look` runs.

Use `std::shared_mutex`. The program around the class makes the threads.
