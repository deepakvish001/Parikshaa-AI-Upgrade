**"`<=` is fine for sorting, it only changes the order of equal items."** In C++ it breaks the strict weak ordering. That is undefined behaviour: it can crash or hang, not just shuffle ties. Use `<`.

**"`(a, b) -> a - b` is the short way to compare ints."** It overflows when the values are far apart, for example 2 · 10^9 and −2 · 10^9, and then the order is wrong. `Integer.compare(a, b)` is just as short and always right.

**"`sort` keeps equal items in input order."** C++ `sort` makes no such promise. It may look stable on 10 items and break on 10^5. Use `stable_sort`, or add the index as a last key.

**"`.reversed()` flips only the last key."** In Java it flips the whole chain built so far. `comparingInt(P::score).thenComparing(P::name).reversed()` sorts by score down **and** name down. Put `.reversed()` right after the key it is meant for.

**"The comparator says if a is bigger than b."** It says if a goes **before** b. In descending order that means "bigger".
