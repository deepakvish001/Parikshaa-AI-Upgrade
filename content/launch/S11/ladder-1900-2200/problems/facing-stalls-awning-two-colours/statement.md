An embroidery market has two rows of stalls facing each other: `p` stalls on the north side and `q` stalls on the south side. Every stall must get one new awning, dyed **red** or **blue**.

A red awning for north stall `i` costs `nr[i]` rupees and a blue one `nb[i]`. For south stall `j` the costs are `sr[j]` and `sb[j]`.

There are `m` narrow crossings. Crossing `k` joins north stall `a[k]` and south stall `b[k]`. If these two awnings have the **same** colour, shoppers cannot tell the two shops apart, and the market pays a fine of `c[k]` rupees.

**Find the smallest total of awning costs and fines.**

Write the function `cheapestAwnings(p, q, nr, nb, sr, sb, a, b, c)` (in Python and C: `cheapest_awnings`) that returns it.
