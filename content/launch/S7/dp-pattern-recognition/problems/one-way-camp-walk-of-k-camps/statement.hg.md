Tree par root se chalo, theek `k` alag camps ghoomo, aur points minus doori sabse badi banao.

`n` camps tree ki tarah jude hain, camp `1` base hai. Har doosre camp `i` se uske parent camp `p[i]` tak `w[i]` lambai ka raasta hai, aur `p[i] < i`. Camp `i` se `v[i]` points milte hain.

- Base se shuru karke **theek `k` alag camps** ghoomte ho (base bhi gina jaata hai). Jin camps se guzarte ho wo sab gine jaate hain.
- Sirf raaston par chalte ho, raasta dobara chal sakte ho, aur **kisi bhi camp par ruk sakte ho**.
- Camp ke points ek hi baar milte hain.

**Points minus kul chali doori ki sabse badi value return karo.**

Function `bestTrek(k, v, p, w)` likho (Python aur C me: `best_trek`).
