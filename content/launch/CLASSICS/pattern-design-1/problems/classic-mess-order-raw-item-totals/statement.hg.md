Central mess do bahut badi tables rakhta hai. Table `A` me `r` rows (hostel) aur `m` columns (dish) hain: `A[i][k]` hostel `i` ke liye dish `k` ki plates ka badlav hai. Table `B` me `m` rows (dish) aur `c` columns (kaccha saamaan) hain: `B[k][j]` dish `k` ki ek plate se saamaan `j` ke stock ka badlav hai. Values negative bhi ho sakti hain (cancel plates, wapas stock).

Dono tables ke lagbhag saare cells `0` hain, isliye tumhe sirf non-zero cells milte hain.

**`r` rows aur `c` columns wali table `C` nikalo, jahan `C[i][j]` saare `k` par `A[i][k] * B[k][j]` ka jod hai, aur uske non-zero cells batao.** Unhe row ke kram me, aur row ke andar column ke kram me likho. Jis cell ke terms jud kar `0` ho jayein, wo list me nahi aata.

Function `multiply(r, m, c, a, b)` likho. `a` aur `b` `(row, column, value)` ki lists hain; `C` ke liye aisi hi list lautao.
