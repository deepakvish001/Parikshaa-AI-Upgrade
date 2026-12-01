The school's annual day is a play about the freedom struggle, and Ananya heads the props committee. She goes to the wholesale market in Chandni Chowk with the committee's money, `M` rupees, and a list of `n` different props: a charkha, lanterns, a printing press made of cardboard, and so on.

Prop `i` costs `p[i]` rupees. The shopkeepers' association has also given the school `k` **discount cards**. A card can be used on one prop only, and then that prop costs `c[i]` rupees instead (`c[i] ≤ p[i]`). Each card can be used once, and a prop can take at most one card. Ananya needs at most one of each prop.

**For each trip, print the largest number of different props Ananya can buy without spending more than `M` rupees.**

She may leave cards unused. If even the cheapest prop is too expensive, the answer is 0.

There are `t` trips (test cases). Write the function `mostProps(p, c, k, M)` (in Python and C: `most_props`) that returns the answer for one trip. With up to `5·10^4` props, a table over props bought and cards used is too slow. The money adds up past `2^31`: use 64-bit integers.
