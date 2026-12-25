A hospital has a day desk and a night desk. A visit slip says `Patient` or `Child`, and the desk goes by **what the slip says**, even when the person standing there is a child. The classes `Patient` (with `final int age`) and `Child extends Patient` are written for you.

**Write the classes `Desk` and `NightDesk extends Desk`.** Each has:
- `long fee(Patient p)`: on the day desk `100 + p.age`
- `long fee(Child c)`: on the day desk `40 + c.age`
- `long collected()`: the sum of all fees this desk object has returned

At the night desk the same patient slip costs `50` more and the same child slip costs `20` more.

The program keeps both desks in variables of type `Desk`. A visit is `v d s a`: desk `d` (`D` day, `N` night), slip `s`, age `a`. Slip `P` is a `Patient` held as `Patient`, `C` is a `Child` held as `Child`, and `H` is a `Child` held in a `Patient` variable. A line `t` asks for the money of both desks.
