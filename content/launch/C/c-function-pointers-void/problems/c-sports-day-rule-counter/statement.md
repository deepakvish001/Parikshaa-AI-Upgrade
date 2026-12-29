**Write `int countPass(const int *a, int n, int limit, int (*rule)(int value, int limit))`.** It returns how many of the `n` values pass `rule`, a function handed over as a function pointer.

- `rule` returns `0` for "no" and **any other number** for "yes". That number may be large or negative.
- Call `rule` exactly once for each value, from the first value to the last.

The program around your function is written for you. It picks one of its four rules for every query, and also records the values that reach the rule, in order.
