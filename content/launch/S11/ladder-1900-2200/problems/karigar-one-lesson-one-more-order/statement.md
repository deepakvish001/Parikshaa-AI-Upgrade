An embroidery market has `p` karigars (embroiderers) and `q` orders for today. You know `m` pairs: pair `i` says karigar `who[i]` can do order `what[i]`. A karigar does at most one order a day, and an order needs exactly one karigar.

The market can give **one lesson**: it picks a karigar and an order that this karigar cannot do yet, and teaches it. The lesson is **useful** if after it the market can finish more orders today than before.

**Count the useful lessons**, that is, the pairs (karigar, order).

Write the function `countLessons(p, q, who, what)` (in Python and C: `count_lessons`) that returns this count.
