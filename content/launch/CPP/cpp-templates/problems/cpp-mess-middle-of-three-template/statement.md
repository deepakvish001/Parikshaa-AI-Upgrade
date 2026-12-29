Write `template <class T> T middleOf(const T& a, const T& b, const T& c)`, which returns the **middle value**: the one in second place when the three are put in order.

It may compare values only with `<`. If two or three values are equal, they take neighbouring places, so for `5 5 9` the middle one is `5`.

The program calls `middleOf` with `int`, `string` and its own type `Clock` (a time of day), which has `<`. `Clock` is declared below your code, so only a template can serve it.
