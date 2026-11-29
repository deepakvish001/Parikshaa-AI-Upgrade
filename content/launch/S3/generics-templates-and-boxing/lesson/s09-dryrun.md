1 template, 2 types, step by step. `maxOf` keeps `best`, starts it at the first item, and replaces it whenever a later item is larger. `main` calls it first on the ints 4, 9, 2 and then on the strings "fig", "pear", "apple".

| Call | `T` | "Larger" means |
|---|---|---|
| `maxOf(nums)` | `int` (Java: `Integer`) | the bigger number |
| `maxOf(fruits)` | `string` (Java: `String`) | later in dictionary order |

The loop is the same text for both calls; only the meaning of `<` (or `compareTo`) changes with `T`. In C++ the compiler made 2 separate functions. In Java 1 method ran 2 times, and the ints were boxed as `Integer` on the way in.

Watch the strings: "pear" beats "fig" because p comes after f, and "apple" loses to "pear" even though it is the longest word. Strings compare letter by letter, not by length.
