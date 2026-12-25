Meena tailor ke paas subah `n` stitching orders hain. Order `i` me uske `t[i]` ghante lagte hain. Order poora hone tak guzarne wale **har ghante** ke liye us order ka customer payment me se `w[i]` rupaye kaat leta hai.

Har order ke liye wo do me se ek chunti hai:

- **Khud silo.** Wo ek time par ek order par kaam karti hai, bina break ke, apni marzi ke kram me, ghante 0 se shuru karke. Agar order `i` ghante `C` par poora hota hai, to `w[i] · C` rupaye kat-te hain.
- **Doosri shop bhej do.** Wo `f[i]` rupaye ki fixed fee deti hai. Isme uska time nahi lagta aur koi katauti nahi hoti.

**Sabse kam total nuksaan nikaalo** (katauti aur fees milake).

Function `minCost(n, t, w, f)` likho (Python aur C me: `min_cost`) jo ye rakam lautaye.
