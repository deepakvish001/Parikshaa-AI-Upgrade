Subah `n` stitching orders hain; order `i` me `t[i]` ghante lagte hain, aur uske poora hone tak guzarne wale **har ghante** ke `w[i]` rupaye kat-te hain. **Sabse kam total nuksaan nikaalo** (katauti aur fees milake).

Har order ke liye do me se ek chuno:

- **Khud silo.** Ek time par ek order par kaam hota hai, bina break ke, apni marzi ke kram me, ghante 0 se shuru karke. Agar order `i` ghante `C` par poora hota hai, to `w[i] · C` rupaye kat-te hain.
- **Doosri shop bhej do.** `f[i]` rupaye ki fixed fee lagti hai. Isme tumhara time nahi lagta aur koi katauti nahi hoti.

Function `minCost(n, t, w, f)` likho (Python aur C me: `min_cost`) jo ye rakam lautaye.
