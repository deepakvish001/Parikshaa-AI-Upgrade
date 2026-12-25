A festival has `n` food stalls. Each stall has one **price rule**, and the owner can change it at any time. A rule is any object with a method `amount(price, qty)` that returns what a customer pays. Rules share no base class.

**Write these.**

- `PlainRule()`: pays `price * qty`.
- `FreeRule(k)`: every `k`-th item is free. So `qty // k` items cost nothing.
- `OffRule(step, off)`: take `price * qty`. For every full `step` rupees in it, `off` rupees are cut.
- `BestOf(rules)`: given a list of rules, pays the smallest of their amounts.
- A dictionary `RULES` that maps the words `plain`, `free` and `off` to the first three classes.
- `Stall(rule)`: keeps the rule in the attribute `rule` and a number `total` that starts at `0`. `quote(price, qty)` returns what the current rule asks. `sell(price, qty)` returns the same and also adds it to `total`.

The program around them is written for you. It makes rules through `RULES`, assigns to `stall.rule`, and also uses a rule class of its own, `Coupon`.
