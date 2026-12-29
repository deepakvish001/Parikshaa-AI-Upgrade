Out-of-village predictions se `B` ridge models blend karo, har village ke liye har model ko alag train kiye bina.

Adviser `b` rows $X$, $y$ par train hokar wo $\beta$ nikalta hai jisme ye sabse chhota ho:

$$\|y - X\beta\|^2 + \lambda_b \|\beta\|^2$$

aur jawab $x^\top \beta$ deta hai (koi constant nahi).

1. **Fair guesses.** Har village `v` aur adviser `b` ke liye: `v` ke **bahar** ki saari rows par train karo aur `v` ki rows guess karo. Isse `(n, B)` shape ki table $P$ banti hai.
2. **Weights.** $w_b \ge 0$ aur $\sum_b w_b = 1$ wale saare $w$ mein se $\|y - Pw\|^2 + \mu \|w\|^2$ sabse chhota karne wala $w$ nikaalo. $\mu > 0$ hai, isliye theek ek hi hai.
3. **Final jawab.** Har adviser ko dobara **saari** rows par train karo aur naye khet ke guesses ko $w$ se milao.

Step 1 ko shabd-ba-shabd karo to 400 numbers wale khet par hazaaron trainings ho sakti hain. Ise bahut kam kaam mein karna hai, aur phir bhi exact.

**`blend_advisers(X, y, village, lams, mu, new_X)` likho.** `village` mein 0 se `K - 1` tak poore numbers, kisi bhi kram mein; har village ki koi row hai aur `K` kam se kam 2. **Teen 1-D arrays return karo:**

- har adviser ke fair guesses ka saari `n` rows par root mean squared error;
- weights $w$;
- `new_X` ki rows ke final jawab.

Inputs mat badalna.
