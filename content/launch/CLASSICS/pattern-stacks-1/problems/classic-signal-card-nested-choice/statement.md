The signal cabin of a railway junction has a rule card that tells which track a train must take. The rule is one string. A rule is either a single answer, a digit or the letter `T` or `F`, or a choice written as `c?x:y`:

- `c` is a sensor reading, the letter `T` (true) or `F` (false);
- `x` and `y` are rules themselves;
- if `c` is `T` the value of the choice is the value of `x`, otherwise the value of `y`.

Choices **group from right to left**, so `T?1:F?2:3` means `T?1:(F?2:3)`. The card has no brackets.

**Find the single character that the rule gives.**

Write the function `readCard(rule)` (in Python and C: `read_card`) that returns this character.
