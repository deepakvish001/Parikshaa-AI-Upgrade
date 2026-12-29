**Take the rules out of `ProfileService`**, so that each hostel can use rules of its own.

The old service is in your part of the starter. Its limits are written inside `save`, and it stops at the first problem. Now every hostel hands in its own list of rules.

Given: `Profile` with a name, an age and a city, and two interfaces:

- `Rule` has `problem(profile)`. It returns one word for what is wrong, or an empty text `""` when all is well.
- `ProfileStore` has `put(profile)`. It keeps the profile.

Write:

- `NameRule(least, most)`: says `short-name` when the name has fewer than `least` letters and `long-name` when it has more than `most`.
- `AgeRule(least)`: says `too-young` when the age is below `least`.
- `ProfileService(rules, store)` with two methods. Both return the list of **all** problems, in the order of the rules. When all is well the list is empty.
  - `check(profile)` only looks. It never stores.
  - `save(profile)` calls `put` once, and only when there is no problem. The same profile may be saved again.

Two rules may give the same word, and then it is in the list twice.

The program goes on changing its own list of rules after it has made a service. A service keeps the rules it had at the start.

The program also has a rule of its own, `CityRule`, and it brings the store.
