Write `fareRule(base, perKm)`, which returns a `Function<Integer, Integer>` as a lambda. `apply(km)` gives `base + perKm * km`; a ride of `0` km still costs `base`.

The program first makes the rule of bus `1`, then of bus `2`, and only then asks for fares. Each rule must remember its own two numbers.
