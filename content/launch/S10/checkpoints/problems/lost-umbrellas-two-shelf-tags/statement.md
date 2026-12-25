A lost-and-found office has `m` empty shelves, numbered `1` to `m`. Today `n` umbrellas came in. Each umbrella has a tag with two shelf numbers `a[i]` and `b[i]`. It must be put on one of these two shelves. The two numbers may be the same, and then there is only one shelf for it.

A shelf can hold **at most one** umbrella. All umbrellas look different.

**Count the ways to put all `n` umbrellas on shelves. Print the count modulo `1000000007`.** Two ways are different if some umbrella ends up on a different shelf.

Write the function `countPlacings(m, a, b)` (in Python and C: `count_placings`) that returns it.
