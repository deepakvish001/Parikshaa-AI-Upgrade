**Jaal.** C++ aur Java me `%` left side ka sign rakhta hai. `7 % 5` 2 hai, par `-7 % 5` −2 hai, 3 nahi. To subtraction ke baad remainder negative ho sakta hai. a = 5 aur b = 1000000006 ke saath `(a - b) % MOD` −1000000001 hai. Ise print karo to jawab galat. Array index ki tarah use karo to program crash. Aage guna karo to baad ki har value galat.

**Ilaaj.** Remainder lene se pehle M jodo.

- Agar a aur b pehle se 0..M − 1 me hain, to a − b −(M − 1)..M − 1 me hai, to `(a - b + MOD) % MOD` 0..M − 1 me hai. Upar wale example ke liye ye 6 deta hai.
- Kisi bhi value x ke liye, bade negative input ke liye bhi, `(x % MOD + MOD) % MOD` use karo. Andar ka `%` x ko −(M − 1)..M − 1 me laata hai, aur phir wahi ilaaj kaam karta hai. Java me `Math.floorMod(x, MOD)` ye 1 call me karta hai.

Kisi bhi x ke liye ek akela `+ MOD` kaafi kyun nahi? x = −3 · 10^9 lo. Tab x + M abhi bhi negative hai. Andar ka `%` pehle aana chahiye.

**Negatives kahan se aate hain.** Sirf a − b se nahi. "Sab minus bure" wale jawab (total minus wo cases jo chhodne hain), badalte signs wale jod, formula me negative coefficient, negative input value, aur mod M me rakhe prefix sums par `pre[r] - pre[l - 1]`. Har jagah subtraction par hi ek baar `+ MOD` jodo, aur baaki program ko kabhi negative value nahi dikhti.

**Hal kiya udaharan 1: bade x par ek polynomial.** P(x) = 3x^3 − 5x^2 + 7x − 2 mod M ko x = 2, 10, −3, M, M + 1 aur 10^18 ke liye nikalo. Horner ka rule P(x) = ((3x − 5)x + 7)x − 2 likhta hai, to loop `r = r * x + c` hai, har coefficient par 1 multiplication. Program 2 cheezein sahi karta hai. Wo loop se pehle `norm(x)` se x reduce karta hai, kyunki 10^18 guna 10^9 ke paas ki value 10^27 hai. Aur wo har coefficient ko `norm` se guzaarta hai, to −5 1000000002 ban jaata hai aur r kabhi negative nahi hota. Har jawab term-by-term jod se check hota hai.

Pehle outputs ka andaaza lagao. P(2) = 24 − 20 + 14 − 2 = 16. P(M) wahi hai jo P(0) = −2, to wo M − 2 = 1000000005 print karta hai. P(M + 1) hai P(1) = 3. P(−3) = −149, to wo 1000000007 − 149 = 999999858 print karta hai. Pehli 3 lines jaal aur ilaaj dikhaati hain: `-7 % 5` aur `(a - b) % MOD` negative aate hain, aur 10^18 reduce hokar 49 banta hai.
