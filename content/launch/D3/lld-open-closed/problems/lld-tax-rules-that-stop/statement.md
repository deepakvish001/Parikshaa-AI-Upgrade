**Write the rules `PercentTax` and `FreeBelow` and rewrite `TaxEngine`**, so that it works with any list of tax rules, and a rule can stop the ones after it.

The starter's `TaxEngine` works for one shop: no tax below 100 rupees, otherwise 5 % on `food` and 18 % on `gadget`. New rules cannot join.

The interface `TaxRule` is given:

- `name()`: the name of the rule.
- `applies(kind, amount)`: whether the rule counts for goods of this kind and price.
- `tax(kind, amount)`: its tax in rupees, asked only when it applies.
- `stops()`: whether the rules after it are left out when it applies.

Your classes:

- `PercentTax(name, kind, percent)` applies to goods of `kind`. Its tax is `percent` % of `amount`, rounded down. It does not stop.
- `FreeBelow(name, limit)` applies to every kind when `amount` is less than `limit`. Its tax is `0`, and it stops.
- `TaxEngine()` starts **without rules**:
  - `addRule(rule)` puts the rule at the end. It returns false and changes nothing when a rule has this name already, otherwise true.
  - `addRuleBefore(rule, name)` puts the rule directly before the rule called `name`. It returns false and changes nothing when the new rule's own name is taken or no rule is called `name`.
  - `taxOn(kind, amount)` goes through the rules in order and returns the sum of the taxes of those that apply, **up to and including the first one that applies and stops**.
  - `trail(kind, amount)` returns the list of the names of these same rules.

A rule that does not apply never stops anything. In one call, a rule is asked `applies` once at most, and a rule after the stop is not asked at all: the program has rules of its own class `Cess` that count this.

In Python the methods are `add_rule`, `add_rule_before` and `tax_on`.
