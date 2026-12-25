The edit desk of a film set has `w` editors and a pile of shots. Rendering a shot gives a number, or it fails by throwing an exception. The director wants the reports **in the order the shots were handed in**, however late each one is finished.

**Write the function** `vector<string> runShots(int w, const vector<function<long long()>>& shots)`:

- Run every shot exactly once on a pool of exactly `w` threads (not on the calling thread). The threads must be able to work at the same time.
- For shot `i` the answer's entry `i` is `ok V`, where `V` is the returned number, or `error M`, where `M` is the `what()` of the exception it threw. Every exception is derived from `std::exception`, but not all have the same type.
- A failed shot does not stop the others. All threads are joined before the function returns.

Use `std::packaged_task` and `std::future`.
