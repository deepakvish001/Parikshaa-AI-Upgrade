**Write the classes `PayPerUse`, `Pack` and `Adviser`**, so that a phone shop can tell a customer the cheapest plan and why it costs that much.

Three things are given. A `Usage` has the fields `minutes` and `gigs` of one month. A `Quote` has a `price` and a `reason`, which is a text. The interface `Plan` has one method, `quote(usage)`: it returns a `Quote`, or nothing when the plan is not possible for this usage. Nothing is `None` in Python, `null` in Java and JavaScript, and `nullopt` in C++.

- `PayPerUse(perMinute, perGig)` is always possible. The price is `minutes * perMinute + gigs * perGig`. The reason is `counted M minutes and G gb`, with the minutes and gigs of the usage.
- `Pack(price, minutes, gigs)` is possible when the usage has at most this many minutes and at most this many gigs. The reason is `unused M minutes and G gb`, with what is left over in the pack.
- `Adviser()` starts without plans:
  - `add(name, plan)` returns `true`, or changes nothing and returns `false` when the name is already there.
  - `remove(name)` returns `true`, or `false` when the name is not there. A plan that is added again later stands at the end.
  - `advise(usage)` returns `name price reason` of the cheapest possible plan, with single spaces. On a tie the plan added first wins. When no plan is possible, it returns `none`.

**In one `advise`, every plan is asked exactly once.** The program has a plan of its own, `Trial`. It counts how often it was asked and writes that into its reason.
