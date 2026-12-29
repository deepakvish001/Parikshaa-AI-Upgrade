**Write the function** `vector<string> runShots(int w, const vector<function<long long()>>& shots)`. A shot returns a number, or throws an exception.

- Run every shot exactly once on a pool of exactly `w` threads (not on the calling thread). The threads must be able to work at the same time.
- For shot `i` entry `i` of the answer is `ok V`, where `V` is the returned number, or `error M`, where `M` is the `what()` of the exception. Every exception is derived from `std::exception`, but not all have the same type.
- The entries are **in the order the shots were handed in**, however late each one finishes.
- A failed shot does not stop the others. All threads are joined before the function returns.

Use `std::packaged_task` and `std::future`.
