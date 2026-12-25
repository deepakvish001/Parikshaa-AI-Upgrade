After the school exams there are `n` bundles of answer sheets. One teacher gets one bundle, and all teachers work **at the same time**.

**Write `check_all(bundles, check)`.** For every `i`, call `check(i, bundles[i])` in a `threading.Thread` of its own. All `n` threads must be started before you wait for any of them. Wait for every thread with `join`. Return a list whose item `i` is the value returned for bundle `i`.

`check` is already written. It returns only when all `n` teachers have started, and the teachers may finish in any order. If the program can never go on, it prints `STUCK`.
