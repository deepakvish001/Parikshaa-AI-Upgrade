Write the class `Device` and the method `operate`: switch on `k` machines one by one and switch them off **in reverse order**, also when something goes wrong.

- `Device` works with try-with-resources. `new Device(name, broken, log)` adds `+name` to `log`. If `broken` is true it throws `IllegalStateException` with message `broken name` and adds nothing. Closing adds `-name`.
- `static void operate(String[] names, int broken, boolean fail, List<String> log)`: switch on `names[0]`, `names[1]`, and so on. Machine number `broken` (from 1) is broken; `0` means none. When all are on, add `work` to `log`, then if `fail` is true throw `IllegalStateException("work failed")`.

Exceptions must leave `operate`. The program catches them, adds `error` and the message, and prints the log.
