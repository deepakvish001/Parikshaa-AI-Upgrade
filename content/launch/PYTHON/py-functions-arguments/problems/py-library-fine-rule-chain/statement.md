Pass a library fine through a list of rules. Each rule is a Python function: you give it the fine and it returns the new fine.

**Write the function `settle(rules, fine)`.** `rules` is a list of functions. Pass the fine through them one after another, in list order, and **return the final fine**. With an empty list the fine stays as it is.

The program around it makes the rule functions, puts some of them in a list and calls `settle`. You do not know what each rule does; just call it.
