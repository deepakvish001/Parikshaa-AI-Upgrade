Rassi ka jhatka number `i`, `a[i]` percent chance se engine chalu karta hai, `i = 1, ..., n` ke liye. **Jhatka `n` se aage chance hamesha `a[n]` percent hi rehta hai.** Jhatke independent hain, aur engine chalte hi tum ruk jaate ho. **Jhatkon ki expected ginti batao, modulo `998244353`.**

**Expected value** saare `k = 1, 2, 3, ...` par k × P(engine theek jhatke k par chale) ka sum hai.

Jawab fraction `p / q` hai. `p × q⁻¹ mod 998244353` print karo, jahan `q⁻¹` wo number hai jiske liye `q × q⁻¹ ≡ 1 (mod 998244353)`.

Function `expectedPulls(n, a)` likho (Python aur C me: `expected_pulls`) jo ye number lautaye.
