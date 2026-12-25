Two buses leave the college gate. Each bus has its own fare: a fixed `base` amount plus `perKm` rupees for every kilometre.

**Write the method `fareRule(base, perKm)`.** It returns a `Function<Integer, Integer>` as a lambda. When the program calls `apply(km)` on it, the answer is `base + perKm * km`. A ride of `0` km still costs `base`.

The rest of the program is written for you. It first makes the rule of bus `1`, then the rule of bus `2`, and only then asks for fares. Each rule must remember its own two numbers.
