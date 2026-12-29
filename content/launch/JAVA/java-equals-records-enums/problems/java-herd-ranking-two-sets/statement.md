Write `Cow implements Comparable<Cow>` and the class `Herd`, which ranks cows by today's milk. A cow is named by `(shed, tag)`; no two cows share both.

`Cow(int shed, int tag, int litres)` has fields `int shed`, `int tag`, `int litres`.
- Two cows are **equal** when shed, tag and litres are all the same; `hashCode` must agree.
- Order: more litres first; then smaller shed; then smaller tag. `compareTo` returns `0` **exactly** when `equals` is `true`.

`Herd()` has:
- `boolean add(int shed, int tag, int litres)`: `false` if cow `(shed, tag)` is already there.
- `boolean milk(int shed, int tag, int litres)`: set today's litres; `false` if no such cow.
- `boolean move(int shed, int tag, int newShed)`: move to `newShed`, keeping tag and litres. `false` if no such cow, or if `(newShed, tag)` is taken (also when `newShed` equals `shed`).
- `boolean gone(int shed, int tag)`: remove the cow; `false` if none.
- `Cow best()`: the first cow in order, or `null` if empty.

`main` is written; its `twin` command puts two cows into a `HashSet` and a `TreeSet` and prints both sizes.
