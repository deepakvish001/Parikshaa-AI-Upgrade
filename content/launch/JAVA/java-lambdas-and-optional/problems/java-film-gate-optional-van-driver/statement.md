At the gate of a film city, each crew member who arrives should be told **the name of the driver** of their van. The answer exists only if **all** of this is true: the person is in the register, their latest entry says `in` (not `out`), it names a van, that van is known, and the van has a driver. Otherwise the gate prints a **new temporary slip**. Slips are numbered, so a slip that is printed when nobody needs it spoils every number after it.

**Write the class `Register`** with:
- `void sign(Person p)`: add the entry; a newer entry for the same name replaces the older one;
- `Optional<Person> find(String name)`;
- `String admit(String name, Map<String, Van> vans, Supplier<String> slip)`: the driver's name, or else what `slip.get()` returns. Call `slip` **only** when there is no driver.

The records are written for you: `Person(String name, boolean in, String van)` and `Van(String driver)`, where `van` and `driver` may be `null`. The rest of the program is written too; at the end it prints how many slips were printed.
