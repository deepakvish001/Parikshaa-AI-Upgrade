Ek gaon ke mele mein `m` stalls hain, aur har stall wahi `n` items bechta hai. `qty[i, j]` batata hai ki stall `i` ne item `j` kitne beche. Item `j` har stall par `price[j]` rupaye ka hai. Stall `i` ne apni jagah ke `rent[i]` rupaye bhi diye, aur ye rent uski row ke **har cell** se ghataya jaata hai.

**Function `takings(qty, price, rent)` likho jo shape `(m, n)` ka array lautaye**, jisme `result[i, j] = qty[i, j] * price[j] - rent[i]`.

`qty` ki shape `(m, n)` hai, `price` ki `(n,)` aur `rent` ki `(m,)`. Teeno ka dtype `int32` hai. Result mein exact values honi chahiye, isliye uske liye `int64` lo: ek product `10^10` tak ja sakta hai. Input arrays ko mat badlo.
