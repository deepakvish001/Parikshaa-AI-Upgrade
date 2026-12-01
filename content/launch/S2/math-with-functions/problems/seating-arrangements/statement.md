It is Diwali at Nani's house, and the cousins line up for the family photo. There is a row of `n` chairs for `n` cousins. Photo uncle Vinod wants **one photo for every different order** of the cousins on the chairs.

Two orders are different if at least one chair has a different cousin. With 3 cousins A, B and C there are 6 orders: ABC, ACB, BAC, BCA, CAB and CBA.

The first chair can take any of the `n` cousins, the next chair any of the `n − 1` left, and so on. So the number of orders is `n! = 1 × 2 × ... × n`.

You get `t` values of `n`. For each one, **print how many different orders there are**.

Write a function `factorial(n)`. If no cousin comes (`n = 0`), the empty row is still **one** way, so `0! = 1`. The answer for `n = 20` is about 2.4 · 10^18, so use a 64-bit integer.
