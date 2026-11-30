A loop visits every value; an `if` inside it picks the ones that matter. Example 4 goes from 1 to 10, adds the even numbers (2 + 4 + 6 + 8 + 10 = 30) and counts the multiples of 3 (3, 6, 9: that is 3).

This shape, **loop + if + counter or accumulator**, solves a huge number of problems: count the primes up to n (S2), count the days with rain, add the marks above 40.

Sometimes the `if` can be removed by changing the loop: the even sum is also `for (int i = 2; i <= n; i += 2)`. Both are correct. Pick the one you can explain in one sentence.
