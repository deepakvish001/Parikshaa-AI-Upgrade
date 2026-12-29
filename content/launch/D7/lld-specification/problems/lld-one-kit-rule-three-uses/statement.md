**Write the rules `AtLeast`, `AtMost`, `Every` and `When`, and the class `KitDesk`, which uses one rule to check a kit, to filter many kits and to build a new kit.** A picnic company packs plates, spoons, cups and bowls into kits.

A `Kit(plates, spoons, cups, bowls)` is given. It has `get(field)`, `set(field, n)`, `total()` (all four counts together) and `copy()`. The interface `Rule` is given too, with two methods:

- `accepts(kit)` says whether the kit keeps the rule. It never changes the kit.
- `lift(kit)` raises counts of this kit, each only as far as the rule needs for the counts that it finds. It never lowers a count and returns nothing.

Your rules:

- `AtLeast(field, n)` accepts `n` or more. Its `lift` raises a smaller count to `n`.
- `AtMost(field, n)` accepts `n` or less. Its `lift` does nothing.
- `Every(rules)` accepts when all its rules accept. Its `lift` lifts with each of them once, in order.
- `When(field, n, rule)`: if the kit has `n` or more of `field`, then `rule` must be kept, and `lift` lifts with it. If not, `When` accepts, and `lift` does nothing.

`KitDesk(rule)` has three methods. The desk and all its answers use this one rule:

- `check(kit)` returns true or false. The kit stays as it is.
- `filter(kits)` returns a new list of the kits that are accepted, in the same order. It holds the same kit objects, not copies. The kits and the given list stay as they are.
- `build()` returns the **smallest kit that is accepted**, or nothing (`None`, `null`, `nullptr`) when there is no such kit. Smallest means that no accepted kit has a smaller count in any field. With these rules there is always such a kit if any kit is accepted. Each call returns a new `Kit`, because the program changes the kits it gets.

One `lift` may not be enough: a count that is raised late can wake up a rule that was asked before it.

The program has a rule of its own, `NoFewer(a, b)`: at least as many of field `a` as of field `b`. It also uses the two methods of your rules directly.
