A planetarium projector has `n` filters in a row. Filter `i` has a colour code `a[i]`. Stacking some filters gives the colour equal to the **XOR** of their codes. Using no filter gives the colour `0`.

A **rack** is a block of neighbouring filters `l, l+1, ..., r`. With one rack you may stack **any subset** of its filters. The **variety** of a rack is the number of **different** colours it can give. Two subsets that give the same code count once.

**Find the sum of the varieties of all `n·(n+1)/2` racks**, modulo `1000000007`.

Write the function `totalColours(a)` (in Python and C: `total_colours`) that returns this value.
