Write the class `DuesBook` for what every student owes the mess. Eating on credit **adds** to the due, paying **subtracts**; a due may go negative (money in advance).

- `int eat(String name, int rupees)`: add to the due of `name` and return the new due.
- `int pay(String name, int rupees)`: subtract and return the new due.
- `int due(String name)`: the due, `0` for a name that owes nothing.
- `boolean sameDue(String a, String b)`: `true` if the two have equal dues.
- `int open()`: how many students have a due that is **not zero**.
