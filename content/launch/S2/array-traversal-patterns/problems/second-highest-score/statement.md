**For each of `t` rounds, print the second highest distinct score, or NONE.**

It is the largest score **strictly smaller** than the top score: for `75 75 60` the top is 75 and the answer is 60. If every score is the same, there is none. Scores are whole numbers from -1000000000 to 1000000000.

Write the function `secondHighest(a)`. It gets the array `a` of one round and returns the answer, using **one walk** with two variables. When there is none, it returns a special value: `LLONG_MIN` in C++ and C, `Long.MIN_VALUE` in Java, `None` in Python and `null` in JavaScript. The surrounding program prints **NONE** for that value, and the number otherwise, one line per round.
