**Write `makeScorer(int& total, const int& bonus)`.** All scorers add into one team total, and a scorer keeps the boundary bonus of the moment it was made. It returns a lambda that takes `int runs` and:

- adds `runs` to `total` (the caller's variable);
- if `runs` is `4` or `6`, also adds the bonus, with the value `bonus` had **when the scorer was made**;
- returns how many balls **this scorer** has taken so far, this one included.

A copy of a scorer takes its own count and bonus with it, and after that the two count separately. The program around the function is written for you. It holds three scorers, in slots `1` to `3`.
