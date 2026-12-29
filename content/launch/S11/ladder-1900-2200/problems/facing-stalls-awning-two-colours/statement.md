There are `p` stalls on the north side and `q` stalls on the south side, and every stall must get one awning, **red** or **blue**. **Find the smallest total of awning costs and fines.**

- A red awning for north stall `i` costs `nr[i]` rupees and a blue one `nb[i]`.
- For south stall `j` the costs are `sr[j]` and `sb[j]`.
- There are `m` crossings. Crossing `k` joins north stall `a[k]` and south stall `b[k]`.
- If these two awnings have the **same** colour, a fine of `c[k]` rupees is paid.

Write the function `cheapestAwnings(p, q, nr, nb, sr, sb, a, b, c)` (in Python and C: `cheapest_awnings`) that returns it.
