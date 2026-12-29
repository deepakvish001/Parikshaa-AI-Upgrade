## Problem

**Let a form run any list of validators and report every problem in the order of the rules.**

```text
Input                    Output
8                        phone:not-digits
min phone 4              -
digits phone
oneof house 2 red blue
set phone 12a45
set house red
check
set phone 98765
check
```

The first check finds one problem, a letter inside the phone number. In the second one the phone is right, so all three rules answer with the empty text.

## Understand The Problem

- One word or nothing is all that a validator says. The form adds the name of the field.
- A validator does not know its field, so the same object can serve two fields.
- `Fresh` remembers what it heard. It shows whether every rule is asked, and only once.

> **Note:** `addRule` is where the parts are plugged together. After that, nobody needs the classes of the rules.

## Coming Up With The Solution

### Example 1: a library card

Rules: `pin` at least 4 letters, `area` one of east and west, `pin` only digits. The values are pin `7b` and area `north`. The answer is pin:short, area:not-listed, pin:not-digits.

**Why this example?** The rules of `pin` stand on both sides of the rule of `area`, so the order across the fields can be seen.

### Brute force

Keep the settings of all rules in the form and write one `if` for each kind. Every new rule then makes `Form` longer, and the rule of the program cannot be used at all.

### Optimal

`Form` holds a list of pairs in the order of adding. `check` walks it once, takes the text or the empty text, asks, and keeps the words that are not empty. `OneOf` copies its words when it is made.

```text
           «interface»
            Validator  <----------- Form
          problem(text)    0..*     addRule(field, validator)
      ^       ^       ^      ^      check(values)
      |       |       |      |
  MinLength OnlyDigits OneOf Fresh (the program's, it remembers)
```

## Writing The Solution

Make one `Form`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) for a check and the extra space is O(r).

Common mistake: Keeping the list that was handed in. It belongs to somebody else, who may change it, and then your validator changes its mind although nobody told it to.

**Copy what you must be able to trust later.**
