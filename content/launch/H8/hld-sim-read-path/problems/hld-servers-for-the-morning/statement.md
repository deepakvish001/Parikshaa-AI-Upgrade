**Choose the servers for a city's school attendance portal: return which type to rent, and how many.** Write `plan(need)`. It returns `{"type": i, "servers": s}`, or `None` when no design holds every need.

Every morning at 8, `pupils` pupils open the portal. Each one loads `pages` pages, and all of it happens within `minutes` minutes. `need` is a dict with these numbers and the ones below. The simulator works like this:

- **Load.** The pages are spread evenly over the `minutes`. So there are `pupils * pages / (minutes * 60)` requests a second, not rounded.
- **Servers.** `types` is the price list. Type `i` is `types[i]`, counted from 0. One server of it can take `rps` requests a second and costs `price` a month. All your servers are of this one type, and they share the load equally.

A design holds when all three are true:

- `busy`: each server gets at most 70% of its `rps`;
- `rack`: `servers` is at most `slots`. The rack has `slots` places, and each server takes one;
- `cost`: `servers * price` is at most `budget`.

`servers` is a whole number, at least 1. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.pupils`. `types` is a list of `ServerType` with `rps` and `price`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object, and each of `types` is an object too. Return `{ type, servers }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
