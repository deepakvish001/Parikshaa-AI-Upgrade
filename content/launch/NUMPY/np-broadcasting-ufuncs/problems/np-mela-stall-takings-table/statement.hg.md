**Function `takings(qty, price, rent)` likho jo shape `(m, n)` ka array lautaye**, jisme `result[i, j] = qty[i, j] * price[j] - rent[i]`.

`qty[i, j]` batata hai stall `i` ne item `j` kitne beche. `qty` ki shape `(m, n)`, `price` ki `(n,)` aur `rent` ki `(m,)` hai, sab `int32`. Rent uski row ke **har cell** se ghatta hai.

Result me exact values chahiye, isliye `int64` lo: ek product `10^10` tak ja sakta hai. Input arrays ko mat badlo.
