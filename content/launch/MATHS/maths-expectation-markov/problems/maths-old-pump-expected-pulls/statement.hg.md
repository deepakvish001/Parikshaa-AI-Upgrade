Harpreet apne khet ka diesel pump rassi kheench kar chalati hai. Jhatka number `i`, `a[i]` percent chance se engine chalu karta hai, `i = 1, ..., n` ke liye. Engine garam aur thanda hota hai, isliye ye chances upar-neeche ho sakte hain. **Jhatka `n` se aage chance hamesha `a[n]` percent hi rehta hai.** Har jhatka baaki jhatkon se independent hai. Engine chalte hi wo ruk jaati hai.

Jhatkon ki ginti ki **expected value** uska lambe samay ka average hai: saare `k = 1, 2, 3, ...` par k × P(engine theek jhatke k par chale) ka sum.

**Jhatkon ki expected ginti batao, modulo `998244353`.**

Jawab ek fraction `p / q` hai. Number `p × q⁻¹ mod 998244353` print karo, jahan `q⁻¹` wo number hai jiske liye `q × q⁻¹ ≡ 1 (mod 998244353)`.

Function `expectedPulls(n, a)` likho (Python aur C me: `expected_pulls`) jo ye number lautaye.
