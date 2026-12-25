A post office prints a label for every parcel. The clerks often mixed up the city and the cash to collect, so these two must now be given **by name**.

**Write `label(name, *, city, cod, **extras)`**, where `city` is `"Pune"` and `cod` is `0` when left out.

- Only `name` may be given without its name. A call such as `label("ravi", "Agra")` must raise `TypeError`.
- Any other named values, such as `gate=4`, are accepted.
- Return one string: the name, the city and the cod, then every extra as `key=value` **in the order the call gave them**, all separated by single spaces.

The program around it is written for you.
