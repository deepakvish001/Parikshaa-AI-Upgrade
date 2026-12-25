Before a treatment, a nurse in a hospital switches on `k` machines one after another. After the treatment they must be switched off **in the reverse order**, also when something goes wrong.

**Write the class `Device` and the method `operate`.**

- `Device` can be used in try-with-resources. `new Device(name, broken, log)` adds `+name` to `log`. But if `broken` is true, it throws `IllegalStateException` with the message `broken name` and adds nothing. Closing a device adds `-name`.
- `static void operate(String[] names, int broken, boolean fail, List<String> log)` switches on the machines `names[0]`, `names[1]`, and so on. Machine number `broken` (counted from 1) is broken; `0` means none is. When all are on, it adds `work` to `log`, and if `fail` is true it then throws `IllegalStateException("work failed")`.

Exceptions must leave `operate`. The program around it catches them, adds `error` and the message, and prints the log.
