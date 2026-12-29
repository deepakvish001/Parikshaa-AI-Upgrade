Write three things to trace a letter passing through `k` offices, where each office divides `100` by its code. A code that is not a number, or the code `0`, stops the letter.

- `DeliveryException`, a checked exception. `new DeliveryException(office, cause)` has the office name as message and keeps `cause`.
- `static void deliver(String[] offices, String[] codes, int i) throws DeliveryException`: at office `i`, do `100 / Integer.parseInt(codes[i])`, then go on to office `i + 1` if any. Whatever goes wrong inside office `i` (its own work or a later office) leaves this method as a **new** `DeliveryException` for office `i`, with what was caught as its cause.
- `static String report(Throwable e)`: walk down the causes. Return the messages of all `DeliveryException`s joined with ` > `, then ` : ` and the simple class name of the first cause that is not a `DeliveryException`.
