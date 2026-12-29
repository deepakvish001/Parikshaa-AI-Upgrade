**Write `RuleBook`: it reads rules like `age > 17 and max ( days , 3 ) < limit`, knows helpers that others add, and says at which word a rule is wrong.**

Three types are given:

- `Helper`: `inputs()` is how many values it takes, `answer(values)` is the number it gives for a list of them.
- `Rule`: `value(variables)` works the rule out with a map from names to whole numbers.
- `RuleError(place, reason)`: the exception to throw. The first word of a rule has the place `1`.

Write `RuleBook()` with `addHelper(name, helper)`, where a name used again replaces the helper, and `read(text)`, which returns a `Rule`. Each book has its own helpers. **A rule keeps the helpers it was read with.**

**The language.** All words have single spaces between them. A rule is made of numbers, variables, `helper ( rule , rule )` and `( rule )`, joined by, from the tightest to the loosest: `+ -`, then `< > =`, then `and`, then `or`. Those of one level are taken from left to right. A name followed by `(` is a helper, any other name is a variable. A helper may take no values: `tick ( )`.

**Values.** All values are whole numbers. `< > =`, `and` and `or` give `1` or `0`; for `and` and `or`, `0` is no and any other number is yes. The left side is worked out first, and the values of a helper from left to right. **`and` does not work out its right side when the left is no, `or` when the left is yes.**

**Errors.** `read` goes from left to right and stops at the first thing wrong:

- `unexpected`: this word cannot stand here. If the text ends too early, the place is one after the last word.
- `helper`: the book has no helper of this name. It is noticed at the name.
- `inputs`: a wrong number of values. It is noticed at the closing `)`, but the place is that of the helper's name.

`value` throws `variable`, with the place of the name, when it needs a variable that the map does not have.

In Python the method is `add_helper`.
