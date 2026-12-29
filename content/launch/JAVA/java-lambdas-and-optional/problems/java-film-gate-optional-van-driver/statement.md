Write the class `Register` for a film city gate, which tells an arriving person the name of their van's driver. There is an answer only if **all** hold: the person is registered, their latest entry says `in` (not `out`), it names a van, the van is known, and it has a driver. Otherwise the gate prints a **new temporary slip**. Slips are numbered, so printing one needlessly spoils every later number.

- `void sign(Person p)`: add the entry; a newer entry for the same name replaces the older.
- `Optional<Person> find(String name)`.
- `String admit(String name, Map<String, Van> vans, Supplier<String> slip)`: the driver's name, else what `slip.get()` returns. Call `slip` **only** when there is no driver.

Written: records `Person(String name, boolean in, String van)` and `Van(String driver)`, where `van` and `driver` may be `null`, and the rest; it prints the slip count at the end.
