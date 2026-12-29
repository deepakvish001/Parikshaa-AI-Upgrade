**Alag alag** letters ke saare arrangements **dictionary order** me ek ek baar likhe jaate hain, 1 se numbered. `a b c` ke liye: `1: abc`, `2: acb`, `3: bac`, `4: bca`, `5: cab`, `6: cba`. 20 letters ke `20! = 2432902008176640000` hain.

**Har word aur number `k` ke liye word ke letters ka `k`-th arrangement print karo.** Diye gaye word me letters ka order matter nahi karta. `k`, 1 aur `n!` ke beech hai, jahan `n` letters ki ginti hai.

Recursive function `kthArrangement(pool, k, fact)` likho (Python aur C me: `kth_arrangement`), jahan `pool` me bache letters **sorted** hain aur `fact[m] = m!`:

- pool khaali ho to khaali word lautaao;
- warna pool me `m` letters hon to har possible pehla letter `(m − 1)!` words ka block shuru karta hai. Wo block dhoondo jisme word `k` hai, uska letter lo, aur baaki letters ke liye yahi karo.

`k` `20!` tak ja sakta hai, isliye 64-bit integer chahiye.
