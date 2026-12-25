On sports day the result desk gets `n` slips of a race, one per runner: name, time, house and a flag that is `1` if the runner was disqualified. There are `m` houses.

The program around your code reads the slips into `Runner` objects and prints. **Write these four functions:**

- `void standings(vector<Runner>& r)`: finishers (flag `0`) come first, faster time first; equal times keep the order of the slips. Disqualified runners come after them, in the order of the slips.
- `vector<int> ranks(const vector<Runner>& r)`: one rank for each finisher of the arranged list. Equal times share a rank and the next ranks are skipped: `1, 2, 2, 4`.
- `vector<long long> housePoints(const vector<Runner>& r, const vector<int>& rank, int m, int top)`: a finisher of rank `k` earns `top - k + 1` points for the house, or `0` if that is negative.
- `int between(const vector<Runner>& r, int finishers, int low, int high)`: the number of finishers with `low ≤ time ≤ high`. The desk asks this `q` times.
