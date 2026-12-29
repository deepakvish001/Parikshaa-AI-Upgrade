Check karo ki model ki skill me achanak chhalaang metric ki wajah se to nahi: length `k` wale poore jawab ki accuracy banam har token ki accuracy.

Model `n` sizes $N_1 < N_2 < \ldots < N_n$ par train hua. Size $N_i$ par ek token $p_i$ probability se sahi hai. $k$ tokens ka jawab tabhi ginta hai jab **saare** tokens sahi hon, jinhe independent maana hai:

$$A_k(i) = p_i^{k}$$

List ki har answer length $k$ ke liye do numbers nikaalo.

**1. Jump.** Do padosi sizes ke beech sabse badi badhat, poori badhat ke hisse me:

$$J_k = \frac{\max_{i < n} \left( A_k(i+1) - A_k(i) \right)}{A_k(n) - A_k(1)}$$

1 ke paas wali value matlab lagbhag sab kuch ek hi step me hota dikhta hai.

**2. Crossing.** Wo jagah jahan $A_k$ pehli baar mark $c$ tak pahunchta hai, axis $x = \log_{10} N$ par. Do padosi sizes ke beech $A_k$ ko $x$ me seedhi line maano. $A_k(1) \ge c$ ho to crossing $x_1$. Agar $A_k(n) < c$ bhi ho, to `-1`.

**`measure_the_jump(sizes, right, lengths, mark)` likho.** Pehle teen `n`, `n` aur `m` length ke 1-D arrays hain, aur `mark` $c$ hai. `m` length ke do arrays return karo: jumps aur crossings. Inputs ko mat badalna.

Dhyan do: lambe jawab ke liye har $A_k(i)$ float ke liye bahut chhota ho sakta hai, phir bhi jump $J_k$ aam number hota hai.
