**Write the classes `MinLength`, `OnlyDigits`, `OneOf` and `Form`**, so that a form can check its fields with any validator.

The interface `Validator` is given. It has one method, `problem(text)`: it returns the empty text `""` when `text` is fine, otherwise one word that names the problem.

- `MinLength(least)`: `short` when `text` has fewer than `least` letters.
- `OnlyDigits()`: `not-digits` when some letter of `text` is not `0` to `9`. The empty text is fine.
- `OneOf(words)`: `not-listed` when `text` is not one of `words`. **The list `words` stays with the program, which may add to it later.** Your validator goes on with the words it was given.

`Form()` starts without rules and has two methods:

- `addRule(field, validator)`: this validator will check this field. A field may have many validators, and one validator may be given for many fields.
- `check(values)`: `values` maps the names of fields to texts. It asks **every rule once, in the order in which the rules were added**, and returns a list with `field:problem` for each rule that finds a problem. A field that is not in `values` has the empty text.

`check` changes neither the form nor `values`.

The program around your classes has a validator of its own, `Fresh`. It says `used` when it was asked about the same text before.

In Python the method is `add_rule`.
