A telecom tower wants to block spam callers. It has a list of `b` spam numbers and a list of `g` numbers of real customers. Every number is a string of digits.

A **rule** is a string of digits of length **at least** `m`. It blocks every number that starts with it. The same string can be a whole number.

Every spam number must be blocked by some rule. No customer number may be blocked.

**Find the smallest number of rules, or `-1` if it cannot be done.**

Write the function `fewestRules(spam, good, m)` (in Python and C: `fewest_rules`) that returns it.
