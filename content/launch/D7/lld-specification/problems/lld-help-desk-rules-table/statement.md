**Write the class `RuleTable`, which reads rules from lines of text and says who should take a ticket.** The office changes its rules every week, and nobody wants to change the program for that.

Two things are given. A `Ticket` has `has(field)`, which says whether the ticket has that field, and `get(field)`, its number. The interface `Operator` has one method, `holds(value, number)`, which returns true or false.

A rule is one line: `name priority person`, and then none or more conditions of three words each, `field operator number`. For example `vip 50 manager plan is 3 age least 2`.

- `RuleTable()` has no rules and knows no operators.
- `addOperator(word, operator)`: from now on this word in a line means this operator. If the word is known already, the new operator takes its place **for lines loaded later**. Rules that are loaded keep the operator they were loaded with.
- `load(text)` reads one line and returns a word:
  - `refused` when an operator in the line is not known. The table stays as it was.
  - `replaced` when a rule with this name is in the table. The old rule goes away, and the new one counts as loaded now.
  - `added` otherwise.
- `decide(ticket)` returns the person of the rule with the **highest priority** among the rules that fit, or `nobody` when none fits. With equal priority the rule that was loaded earlier wins.

A rule fits when all its conditions hold. A condition holds when the ticket has the field and `holds`, called with the ticket's value and the number of the condition, returns true. A field that the ticket does not have makes the condition fail, whatever the operator. A rule with no conditions always fits.

The program has two tables, `a` and `b`, and all the operators are its own. In Python the method is `add_operator`.
