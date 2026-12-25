The hostel mess never takes the biggest or the smallest of three suggestions. It takes the **middle one**: the value in second place when the three are put in order. It does this for roti counts, for dish names and for serving times.

**Write one function template `middleOf`:** `template <class T> T middleOf(const T& a, const T& b, const T& c)` returns the middle value. It may compare values only with `<`. If two or three values are equal, they take neighbouring places, so for `5 5 9` the middle one is `5`.

The program around it is written for you. It calls `middleOf` with `int`, with `string` and with its own type `Clock` (a time of day), which has `<`. `Clock` is declared below your code, so only a template can serve it.
