`k` scorer threads write on **one scoreboard** at the same time. It has five counters: `runs`, `wickets`, `balls`, `dots` and `boundaries`.

**Write the function `void recordBall(Board& board, int result)`.** `result` is `-1` for a wicket, otherwise the runs scored on the ball, `0` to `6`.

- Every call adds one to `balls`.
- A wicket adds one to `wickets` and nothing else except `balls`.
- Otherwise `result` is added to `runs`. A result of `0` also adds one to `dots`. A result of `4` or `6` also adds one to `boundaries`.

Each counter is a `Counter`. It works like `std::atomic<long long>`: it has `load`, `store`, `fetch_add`, `++` and `+=`. No update may be lost. The rest of the program is written for you.
