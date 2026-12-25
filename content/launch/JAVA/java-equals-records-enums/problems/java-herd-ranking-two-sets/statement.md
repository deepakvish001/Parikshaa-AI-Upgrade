A dairy farm names a cow by its shed number and tag number `(shed, tag)`. No two cows in the herd share both. Each cow has its litres of milk for today.

**Write the class `Cow implements Comparable<Cow>`** with the constructor `Cow(int shed, int tag, int litres)` and the fields `int shed`, `int tag`, `int litres`.

- Two `Cow` objects are **equal** when shed, tag and litres are all the same. `hashCode` must agree.
- The order: more litres first; then smaller shed; then smaller tag. `compareTo` returns `0` **exactly** when `equals` is `true`.

**Write the class `Herd`** with a constructor `Herd()` and:

- `boolean add(int shed, int tag, int litres)`: `false` if a cow `(shed, tag)` is already there.
- `boolean milk(int shed, int tag, int litres)`: set today's litres. `false` if there is no such cow.
- `boolean move(int shed, int tag, int newShed)`: the cow moves to `newShed`, keeping tag and litres. `false` if there is no such cow, or if `(newShed, tag)` is taken (also when `newShed` equals `shed`).
- `boolean gone(int shed, int tag)`: remove the cow. `false` if there is none.
- `Cow best()`: the first cow in the order, or `null` for an empty herd.

`main` is written for you. For a `twin` command it puts two `Cow` objects into a `HashSet` and into a `TreeSet` and prints both sizes.
