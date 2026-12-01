Neha practises on a typing app. The app has n lessons in a fixed order, and lesson i takes `a[i]` seconds. In a free period she has T seconds. She picks a **stretch** of lessons in a row, from a first lesson to a last one, and does all of them. **How many different stretches have a total time of at most T?**

The first line has `n` and `T` (1 ≤ n ≤ 10^5, 1 ≤ T ≤ 10^14). The second line has `n` numbers: the time of lessons 1 to `n`, each from 1 to 10^9. Print 1 number: how many stretches have a total of at most `T`. A total equal to `T` fits. If no lesson fits, print 0.

Watch 3 things: a single lesson can be longer than `T`, so the window can become empty; the count can pass 2^31 - 1; and a sum can pass 2^31 - 1 too.

For `n = 6`, `T = 10` and times `4 2 6 3 1 5`, all 6 single lessons fit, 5 pairs fit, and 2 runs of 3 fit: `6 3 1` makes 10 and `3 1 5` makes 9. No 4 lessons in a row fit. Print `13`. For `n = 4`, `T = 5` and times `3 7 2 2`, the lessons 3, 2 and 2 fit alone, and `2 2` fits as a pair. Print `4`.
