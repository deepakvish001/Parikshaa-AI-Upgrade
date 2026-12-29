There are `p` karigars (embroiderers), `q` orders for today and `m` pairs: pair `i` says karigar `who[i]` can do order `what[i]`. **Count the useful lessons**, that is, the pairs (karigar, order).

- A karigar does at most one order a day, and an order needs exactly one karigar.
- A **lesson** picks a karigar and an order that this karigar cannot do yet, and teaches it. Only one lesson is given.
- A lesson is **useful** if after it more orders can be finished today than before.

Write the function `countLessons(p, q, who, what)` (in Python and C: `count_lessons`) that returns this count.
