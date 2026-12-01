Many "special number" checks are a digit loop plus one comparison.

**Armstrong number:** with k digits, the sum of each digit to the power k gives the number back. 153 has 3 digits: 1 + 125 + 27 = 153, so it is Armstrong. 154 is not: 1 + 125 + 64 = 190.

This needs **two passes**: the first counts the digits (you need k first), the second adds the powers. The first pass destroys the number, so Example 3 works on a copy `t`. The power is a small `for` loop that multiplies `d` by itself k times. We avoid `pow`: it works with `double` and can come out slightly wrong.

**Perfect number:** it equals the sum of its divisors smaller than itself. 28 = 1 + 2 + 4 + 7 + 14, so 28 is perfect. This is not a digit loop but a loop over every `i` from 1 to n − 1, adding `i` when `n % i == 0`.

Example 3 reads 153 and prints `armstrong YES` and `perfect NO`.
