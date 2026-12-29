Write `Desk` and `NightDesk extends Desk`. A desk charges by **what the visit slip says** (`Patient` or `Child`), even when the person is a child. `Patient` (with `final int age`) and `Child extends Patient` are written.

- `long fee(Patient p)`: on the day desk `100 + p.age`
- `long fee(Child c)`: on the day desk `40 + c.age`
- `long collected()`: the sum of all fees this desk object has returned

At the night desk the same patient slip costs `50` more and the same child slip `20` more.

The program keeps both desks in variables of type `Desk`. A visit is `v d s a`: desk `d` (`D` day, `N` night), slip `s`, age `a`. Slip `P` is a `Patient` held as `Patient`, `C` a `Child` held as `Child`, `H` a `Child` held in a `Patient` variable. A line `t` asks for both desks' money.
