Position `p` se batteries me charge bharne aur unki ranges khaali karne ko simulate karo.

Rack me `n` batteries hain. Battery `i` `cap[i]` units rakh sakti hai. Sab khaali shuru hoti hain. `q` visits:

- `1 p k`: battery `p` se shuru karke right ki taraf `k` units daale jaate hain. Har battery bharne tak ya units khatam hone tak bharti hai. Units khatam ho ya rack khatam ho to ruk jaata hai.
- `2 l r`: batteries `l` se `r` le jaayi jaati hain. Unme total charge batao. Wo khaali wapas aati hain.

**Type 1 ke liye charge paane wali aakhri battery aur bache units print karo. Type 2 ke liye total charge.**

Function `chargeRack(n, cap, ops)` likho (Python aur C me: `charge_rack`) jo har visit ki ek entry lautaye.
