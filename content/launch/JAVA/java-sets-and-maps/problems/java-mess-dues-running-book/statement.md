The mess manager writes down what every student owes. Eating on credit **adds** to the due, paying **subtracts** from it. A student may pay more than the due; the due is then negative (money in advance).

**Write the class `DuesBook`** with five methods:

- `int eat(String name, int rupees)` adds to the due of `name` and returns the new due.
- `int pay(String name, int rupees)` subtracts from the due and returns the new due.
- `int due(String name)` returns the due, `0` for a name that owes nothing.
- `boolean sameDue(String a, String b)` returns `true` if the two students have equal dues.
- `int open()` returns how many students have a due that is **not zero**.

The program around the class is written for you.
