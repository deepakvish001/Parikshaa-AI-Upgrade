**`n` water baths ke temperatures aise badlo ki total kharch sabse kam ho, aur wo kharch lautao.** Bath `i` abhi `a_i` par hai. Garam karne me `u_i` coins per degree, thanda karne me `d_i` coins per degree. Naye temperatures whole numbers hain, kitne bhi kam ya zyada, zero se neeche bhi.

`m` rules hain. Rule `(i, j, c, p)` chahta hai ki naye temperatures `x` me `x_i - x_j ≤ c` ho. `c` negative ho sakta hai: tab bath `i`, bath `j` se kam se kam `-c` degree thanda ho. Rule tod sakte ho, par `c` se upar har degree ke `p` coins do.

Total kharch = baths badalne ka kharcha plus toote rules ka payment.

`cheapestSetting(a, u, d, rules)` likho (Python aur C me: `cheapest_setting`) jo ye kharch lautaye.
