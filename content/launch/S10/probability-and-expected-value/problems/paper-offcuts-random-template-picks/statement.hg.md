Ek printing press ki shelf par kaagaz ke `n` offcuts (bache tukde) hain. Offcut `i` ki width `w[i]` aur height `h[i]` hai.

Jab tak shelf khaali na ho, printer ye karta hai: bache hue offcuts me se ek barabar chance se uthaata hai aur usse chhote cards banata hai. Phir wo uthaya hua offcut **aur har bacha offcut jo usse na zyada chauda hai na zyada lamba** phenk deta hai. Offcuts ko ghuma nahi sakte. Same size ke do offcuts ek doosre ko hata dete hain.

**Picks ki expected ginti nikaalo**, modulo `998244353`. Fraction `P/Q` ko `P · Q⁻¹ mod 998244353` ki tarah print karte hain.

Function `expectedPicks(n, w, h)` likho (Python aur C me: `expected_picks`).
