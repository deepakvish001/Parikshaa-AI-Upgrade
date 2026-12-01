Before you can say "this code is fast enough", you need a little maths. Not hard maths: a few powers, one kind of logarithm, 2 sum formulas and 1 table. That is all this lesson is.

Here is why it matters. A judge gives your program about **1 second**. In 1 second a computer does roughly **10^8 simple steps** (an addition, a comparison, an array read). So the real question for every problem is: *how many steps will my code take for the largest input?* To answer it you must count loops, and loops count in powers, logs and sums.

The same maths also tells you **how big a number can get**. 2^62 has 19 digits; 1 + 2 + … + 10^9 is about 5 · 10^17. If you can guess these sizes in your head, you pick `long long` (C++) or `long` (Java) before the judge says Wrong Answer.

By the end you will be able to look at `n = 10^5` and say, in a few seconds, "n² is 10^10, too slow; n log n is about 1.7 · 10^6, fine".
