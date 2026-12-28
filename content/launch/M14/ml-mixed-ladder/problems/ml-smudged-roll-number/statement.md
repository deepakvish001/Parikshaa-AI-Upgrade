Rain fell on an answer sheet and the roll number is smudged. A reading machine looked at each of its `n` places and gave a chance for every digit from 0 to 9. The places are independent, so the chance of a whole number is the product of its digits' chances.

The office helps with one rule. Place $i$ has a fixed weight $w_i$, and every roll number $d_1 d_2 \ldots d_n$ that was ever given out satisfies

$$(w_1 d_1 + w_2 d_2 + \ldots + w_n d_n) \bmod m = r$$

Call a number **possible** if it obeys the rule and its chance is above 0. A roll number may start with 0; it always has `n` digits.

**Write `read_roll(chance, weight, m, r)`.** `chance` has shape `(n, 10)`, where `chance[i][d]` is the chance of digit `d` at place `i`, and `weight` has shape `(n,)`. Return three things:

1. the `n` digits of the **likeliest possible number**;
2. the natural log of its chance;
3. how **sure** we are: its chance divided by the sum of the chances of **all** possible numbers.

If two numbers have logs of their chances that differ by less than `0.000000001`, they count as equally likely; then the smaller number wins. If no number is possible, return `None`.

Do not change the inputs. The program around your function reads the cases and prints the results.
