**Write the class `Wiring`**, which joins the parts of a taxi fare, can wrap any part, and can be copied with one part replaced for a test.

These are given:

- `Fare` has `of(km)`: the rupees for a ride of `km` kilometres.
- `Parts` has `get(name)`, which returns a `Fare`.
- A **maker** takes a `Parts` and returns a new `Fare`; it asks the `Parts` for the fares it needs.
- A **wrapper** takes a `Fare` and returns another `Fare` around it.

`Wiring()` starts empty and has four methods:

- `provide(name, maker)` sets the maker of a part. If the part has a maker already, the new one takes its place and the wrappers of the part stay.
- `wrap(name, wrapper)` adds a wrapper to a part. The wrapper added first is the innermost. It may come before `provide`.
- `replace(name, maker)` returns a **new** `Wiring`: a copy in which this part has the new maker and none of its old wrappers. All other parts keep theirs. The old wiring does not change, and later changes to one of the two never show in the other.
- `build(name)` makes this part and returns it, wrapped.

Within one `build`, each part is made and wrapped **at most once, and only if it is needed**: everybody who asks for it gets the same wrapped part. The next `build` makes everything anew.
