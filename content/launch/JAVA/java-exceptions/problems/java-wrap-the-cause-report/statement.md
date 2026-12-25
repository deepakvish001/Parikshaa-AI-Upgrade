A letter passes through `k` offices, one after another. Each office reads its own code for the letter and divides `100` by it. A code that is not a number, or the code `0`, stops the letter. The head office wants to know the whole path and the real reason.

**Write three things.**

- The class `DeliveryException`, a checked exception. `new DeliveryException(office, cause)` has the office name as its message and keeps `cause`.
- `static void deliver(String[] offices, String[] codes, int i) throws DeliveryException` works at office `i`: it does `100 / Integer.parseInt(codes[i])` and then goes on to office `i + 1`, if there is one. Whatever goes wrong inside office `i`, its own work or a later office, leaves this method as a **new** `DeliveryException` for office `i`, with what was caught as its cause.
- `static String report(Throwable e)` walks down the causes. It returns the messages of all `DeliveryException`s joined with ` > `, then ` : ` and the simple class name of the first cause that is not a `DeliveryException`.
