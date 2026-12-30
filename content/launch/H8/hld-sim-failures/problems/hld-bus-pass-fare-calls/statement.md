**Choose the timeout, the number of tries and the number of workers for a bus-pass site whose renewals call a slow fare office.** Write `plan(need)`. It returns `{"timeout_s": s, "tries": k, "workers": n}`, or `None` when no design holds every need.

Each second `renewals` people renew a pass. For each one a worker calls the fare office. If no answer has come after `s` seconds, the try has failed, and the same worker calls again at once, up to `k` tries in all.

The office has a `calm` and a `slow` hour. For each, `answers` is a list of `[seconds, percent]`: that percent of the calls is answered after exactly that many seconds. The rest is never answered. An answer that comes after exactly `s` seconds still counts. Tries do not depend on each other.

For one hour, let `p` be the part of calls answered within `s` seconds and `q = 1 - p`. Then:

- a renewal succeeds with chance `1 - q^k`;
- it makes `m = 1 + q + ... + q^(k-1)` calls on average;
- one call holds the worker until its answer comes, or for the full `s` seconds if none has come by then. `h` is the mean of this over all calls, in seconds;
- `renewals * m` calls a second reach the office, and `renewals * m * h` workers are busy.

A design holds when all five are true. The needs `success`, `office` and `workers` must hold in both hours:

- `success`: the chance is at least the percent that `success` gives for that hour;
- `wait`: `s * k` is at most `wait_s`;
- `office`: the calls a second are at most `office_rps`;
- `workers`: the busy workers are at most 80% of `n`;
- `cost`: `n * worker_price` is at most `budget`.

All values are exact fractions; nothing is rounded. Ranges: `timeout_s` 1 to 60, `tries` 1 to 6, `workers` 1 to 5000, whole numbers. **Any design that holds is right.** You may call the simulator below your function: `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names. `answers` and `success` are maps with the keys `calm` and `slow`: `need.answers.get("slow")` in Java, `need.answers.at("slow")` in C++. The answers of each hour are rows of two numbers.
- Java and C++: return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ timeout_s, tries, workers }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- In a Java `Design`, `timeout_s` is `timeoutS`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
