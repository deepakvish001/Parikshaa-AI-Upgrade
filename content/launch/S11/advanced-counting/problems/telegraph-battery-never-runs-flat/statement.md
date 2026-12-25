A telegraph office in the hills runs on a battery. In the morning the battery holds `s` units. The day is a row of `a + b` slots:

- in `a` of the slots the clerk **cranks** the generator, and the battery gains `1` unit;
- in the other `b` slots she **sends** a telegram, and the battery loses `k` units.

A telegram can be sent only if the battery has at least `k` units at that moment, so the battery never drops below zero. It has no upper limit.

**Count the different days that can really happen, modulo `1000000007`.** Two days are different if in some slot one has cranking and the other has sending.

Write the function `countDays(s, a, b, k)` (in Python and C: `count_days`) that returns the count.
