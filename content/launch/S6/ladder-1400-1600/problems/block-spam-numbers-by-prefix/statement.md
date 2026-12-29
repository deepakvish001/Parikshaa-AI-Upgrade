**Find the smallest number of rules needed, or `-1` if it cannot be done.**

- There is a list of `b` spam numbers and a list of `g` customer numbers. Every number is a string of digits.
- A **rule** is a string of digits of length **at least** `m`. It blocks every number that starts with it. It can be a whole number.
- Every spam number must be blocked by some rule.
- No customer number may be blocked.

Write `fewestRules(spam, good, m)` (in Python and C: `fewest_rules`) that returns it.
